import type { PriceData } from "./types";

/* -------------------- crypto market metadata -------------------- */

export interface MarketSymbol {
  id: string;
  name: string;
  tv: string;
}

export interface MarketCategory {
  label: string;
  color: string;
  list: MarketSymbol[];
}

export const CATEGORIES: Record<string, MarketCategory> = {
  crypto: {
    label: "Cryptocurrency",
    color: "orange",
    list: [
      { id: "BTCUSD", name: "Bitcoin", tv: "COINBASE:BTCUSD" },
      { id: "ETHUSD", name: "Ethereum", tv: "COINBASE:ETHUSD" },
      { id: "SOLUSD", name: "Solana", tv: "COINBASE:SOLUSD" },
      { id: "XRPUSD", name: "XRP", tv: "COINBASE:XRPUSD" },
      { id: "ADAUSD", name: "Cardano", tv: "COINBASE:ADAUSD" },
      { id: "DOGEUSD", name: "Dogecoin", tv: "COINBASE:DOGEUSD" },
    ],
  },
};

/* -------------------- defaults -------------------- */

export const DEFAULT_CATEGORY = "crypto";
export const DEFAULT_SYMBOL = "BTCUSD";

export const START_BALANCE = 100000;
export const ADD_FUNDS_AMOUNT = 5000;

export const PRICE_UPDATE_INTERVAL = 250; // ms
export const MAX_NOTIFICATIONS = 4;
export const MAX_TRADES_HISTORY = 50;

/* -------------------- helpers -------------------- */

export function findTvSymbol(id: string): string {
  for (const cat of Object.values(CATEGORIES)) {
    const found = cat.list.find((s) => s.id === id);
    if (found) return found.tv;
  }

  return `COINBASE:${id}`;
}

export function findSymbolMeta(id: string): MarketSymbol | undefined {
  for (const cat of Object.values(CATEGORIES)) {
    const found = cat.list.find((s) => s.id === id);
    if (found) return found;
  }

  return undefined;
}

/**
 * Simulated random-walk price generator.
 * Prices can move up or down without an upward bias.
 */
export function generateNextPrice(current: number, base: number): number {
  const VOLATILITY = 0.015;
  const meanReversionStrength = 0.03;

  const meanReversion =
    base > 0 ? ((base - current) / base) * meanReversionStrength : 0;

  const shock = (Math.random() - 0.5) * 2 * VOLATILITY;

  const next = current * (1 + shock + meanReversion);

  return Math.max(0.01, Math.round(next * 100) / 100);
}

export function mockSeries(points: number, startValue: number) {
  const out: { name: string; value: number }[] = [];

  let value = startValue;

  for (let i = 0; i < points; i++) {
    const change = (Math.random() - 0.5) * (value * 0.004);

    value = Math.max(0, Math.round((value + change) * 100) / 100);

    out.push({
      name: `T${i + 1}`,
      value,
    });
  }

  return out;
}

export type { PriceData };
