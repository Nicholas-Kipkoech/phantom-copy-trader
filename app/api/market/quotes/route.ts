import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const BINANCE_URL = "https://api.binance.com/api/v3/ticker/24hr";
const MAX_SYMBOLS = 12;

// Map your internal symbols to Binance USDT trading pairs.
const CRYPTO_PAIRS: Record<string, string> = {
  BTCUSD: "BTCUSDT",
  ETHUSD: "ETHUSDT",
  SOLUSD: "SOLUSDT",
  XRPUSD: "XRPUSDT",
  ADAUSD: "ADAUSDT",
  DOGEUSD: "DOGEUSDT",
};

type BinanceTicker = {
  lastPrice: string;
  priceChange: string;
  priceChangePercent: string;
  prevClosePrice: string;
  highPrice: string;
  lowPrice: string;
  openPrice: string;
  closeTime: number;
};

function jsonResponse(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}

function unavailableQuote(symbol: string) {
  return {
    symbol,
    available: false,
    price: null,
    change: null,
    changePercent: null,
    previousClose: null,
    high: null,
    low: null,
    open: null,
    timestamp: null,
  };
}

export async function GET(request: NextRequest) {
  const rawSymbols = request.nextUrl.searchParams.get("symbols");

  if (!rawSymbols) {
    return jsonResponse({ error: "Provide at least one symbol." }, 400);
  }

  const symbols = [
    ...new Set(
      rawSymbols
        .split(",")
        .map((symbol) => symbol.trim().toUpperCase())
        .filter(Boolean),
    ),
  ];

  if (!symbols.length || symbols.length > MAX_SYMBOLS) {
    return jsonResponse(
      { error: `Request between 1 and ${MAX_SYMBOLS} symbols.` },
      400,
    );
  }

  const invalidSymbols = symbols.filter((symbol) => !CRYPTO_PAIRS[symbol]);

  if (invalidSymbols.length) {
    return jsonResponse(
      {
        error: `Unsupported crypto symbols: ${invalidSymbols.join(", ")}`,
      },
      400,
    );
  }

  try {
    const quotes = await Promise.all(
      symbols.map(async (symbol) => {
        try {
          const url = new URL(BINANCE_URL);
          url.searchParams.set("symbol", CRYPTO_PAIRS[symbol]);

          const response = await fetch(url.toString(), {
            cache: "no-store",
            signal: AbortSignal.timeout(10000),
          });

          if (!response.ok) {
            throw new Error(`Binance returned ${response.status}`);
          }

          const data = (await response.json()) as BinanceTicker;

          const price = Number(data.lastPrice);
          const change = Number(data.priceChange);
          const changePercent = Number(data.priceChangePercent);
          const previousClose = Number(data.prevClosePrice);
          const high = Number(data.highPrice);
          const low = Number(data.lowPrice);
          const open = Number(data.openPrice);

          const available =
            Number.isFinite(price) &&
            price > 0 &&
            Number.isFinite(data.closeTime) &&
            data.closeTime > 0;

          if (!available) {
            return unavailableQuote(symbol);
          }

          return {
            symbol,
            available: true,
            price,
            change: Number.isFinite(change) ? change : null,
            changePercent: Number.isFinite(changePercent)
              ? changePercent
              : null,
            previousClose: Number.isFinite(previousClose)
              ? previousClose
              : null,
            high: Number.isFinite(high) ? high : null,
            low: Number.isFinite(low) ? low : null,
            open: Number.isFinite(open) ? open : null,
            timestamp: data.closeTime,
          };
        } catch (error) {
          console.error(`Crypto quote error (${symbol}):`, error);
          return unavailableQuote(symbol);
        }
      }),
    );

    return jsonResponse({
      quotes,
      provider: "Binance",
      fetchedAt: Date.now(),
    });
  } catch (error) {
    console.error("Crypto market data error:", error);

    return jsonResponse(
      {
        error: "Unable to retrieve cryptocurrency prices. Try again shortly.",
      },
      502,
    );
  }
}
