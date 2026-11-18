import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const FINNHUB_URL = "https://finnhub.io/api/v1";
const MAX_SYMBOLS = 12;

type FinnhubQuote = {
  c: number;
  d: number;
  dp: number;
  h: number;
  l: number;
  o: number;
  pc: number;
  t: number;
};

function jsonResponse(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}

export async function GET(request: NextRequest) {
  const apiKey = process.env.FINNHUB_API_KEY;

  if (!apiKey) {
    return jsonResponse({ error: "Market data API is not configured." }, 500);
  }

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

  const validSymbols = symbols.every((symbol) =>
    /^[A-Z0-9.-]{1,15}$/.test(symbol),
  );

  if (!validSymbols) {
    return jsonResponse({ error: "Invalid symbol format." }, 400);
  }

  try {
    const quotes = await Promise.all(
      symbols.map(async (symbol) => {
        const url = new URL(`${FINNHUB_URL}/quote`);
        url.searchParams.set("symbol", symbol);
        url.searchParams.set("token", apiKey);

        const response = await fetch(url.toString(), {
          cache: "no-store",
          signal: AbortSignal.timeout(10000),
        });

        if (!response.ok) {
          throw new Error(`Finnhub returned ${response.status}`);
        }

        const data = (await response.json()) as FinnhubQuote;

        const available =
          Number.isFinite(data.c) &&
          data.c > 0 &&
          Number.isFinite(data.t) &&
          data.t > 0;

        return {
          symbol,
          available,
          price: available ? data.c : null,
          change: available ? data.d : null,
          changePercent: available ? data.dp : null,
          previousClose: available ? data.pc : null,
          high: available ? data.h : null,
          low: available ? data.l : null,
          open: available ? data.o : null,
          timestamp: available ? data.t * 1000 : null,
        };
      }),
    );

    return jsonResponse({
      quotes,
      provider: "Finnhub",
      fetchedAt: Date.now(),
    });
  } catch (error) {
    console.error("Finnhub quote error:", error);

    return jsonResponse(
      { error: "Unable to retrieve market quotes. Try again shortly." },
      502,
    );
  }
}
