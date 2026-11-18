export type MarketCategory = "Stocks" | "ETFs";

export type MarketSymbol = {
  symbol: string;
  name: string;
  category: MarketCategory;
  exchange: string;
  currency: string;
};

export const MARKET_SYMBOLS: MarketSymbol[] = [
  {
    symbol: "AAPL",
    name: "Apple",
    category: "Stocks",
    exchange: "NASDAQ",
    currency: "USD",
  },
  {
    symbol: "MSFT",
    name: "Microsoft",
    category: "Stocks",
    exchange: "NASDAQ",
    currency: "USD",
  },
  {
    symbol: "NVDA",
    name: "NVIDIA",
    category: "Stocks",
    exchange: "NASDAQ",
    currency: "USD",
  },
  {
    symbol: "AMZN",
    name: "Amazon",
    category: "Stocks",
    exchange: "NASDAQ",
    currency: "USD",
  },
  {
    symbol: "GOOGL",
    name: "Alphabet",
    category: "Stocks",
    exchange: "NASDAQ",
    currency: "USD",
  },
  {
    symbol: "META",
    name: "Meta Platforms",
    category: "Stocks",
    exchange: "NASDAQ",
    currency: "USD",
  },
  {
    symbol: "TSLA",
    name: "Tesla",
    category: "Stocks",
    exchange: "NASDAQ",
    currency: "USD",
  },
  {
    symbol: "AMD",
    name: "Advanced Micro Devices",
    category: "Stocks",
    exchange: "NASDAQ",
    currency: "USD",
  },
  {
    symbol: "SPY",
    name: "SPDR S&P 500 ETF",
    category: "ETFs",
    exchange: "NYSE Arca",
    currency: "USD",
  },
  {
    symbol: "QQQ",
    name: "Invesco QQQ ETF",
    category: "ETFs",
    exchange: "NASDAQ",
    currency: "USD",
  },
  {
    symbol: "VTI",
    name: "Vanguard Total Stock Market ETF",
    category: "ETFs",
    exchange: "NYSE Arca",
    currency: "USD",
  },
  {
    symbol: "VOO",
    name: "Vanguard S&P 500 ETF",
    category: "ETFs",
    exchange: "NYSE Arca",
    currency: "USD",
  },
];

export function getMarketSymbol(symbol: string) {
  return MARKET_SYMBOLS.find((item) => item.symbol === symbol.toUpperCase());
}
