export type MarketQuote = {
  symbol: string;
  available: boolean;
  price: number | null;
  change: number | null;
  changePercent: number | null;
  previousClose: number | null;
  high: number | null;
  low: number | null;
  open: number | null;
  timestamp: number | null;
};

export type MarketQuotesResponse = {
  quotes: MarketQuote[];
  provider: string;
  fetchedAt: number;
};

export function isQuoteFresh(quote: MarketQuote, maxAgeMs = 15 * 60 * 1000) {
  if (!quote.available || !quote.timestamp) return false;

  const age = Date.now() - quote.timestamp;

  return age >= 0 && age <= maxAgeMs;
}

export function formatPrice(
  value: number | null | undefined,
  currency = "USD",
) {
  if (value == null || !Number.isFinite(value)) return "—";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercent(value: number | null | undefined) {
  if (value == null || !Number.isFinite(value)) return "—";

  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
}

export function formatMarketTime(timestamp: number | null) {
  if (!timestamp) return "Unavailable";

  return new Date(timestamp).toLocaleString();
}
