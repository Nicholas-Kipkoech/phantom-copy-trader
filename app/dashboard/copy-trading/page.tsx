"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Activity,
  BarChart3,
  Filter,
  Globe2,
  Search,
  ShieldCheck,
  Star,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { formatMoney } from "@/lib/utils";

type Risk = "Low" | "Medium" | "High";

interface Trader {
  id: string;
  name: string;
  country: string;
  flag: string;
  avatar: string;
  strategy: string;
  description: string;
  totalReturn: number;
  monthlyReturn: number;
  winRate: number;
  totalTrades: number;
  followers: number;
  riskLevel: Risk;
  riskScore: number;
  minCopyAmount: number;
  assets: string[];
  maxDrawdown: number;
  profitFactor: number;
  sharpeRatio: number;
}

// IMPORTANT:
// The names below are real public figures.
// ALL performance statistics are fictional demo values.
// These people are NOT represented as platform members,
// partners, endorsers, or actual copy-trading providers.

const TRADERS: Trader[] = [
  {
    id: "1",
    name: "George Soros",
    country: "United States",
    flag: "🇺🇸",
    avatar: "GS",
    strategy: "Global Macro",
    description:
      "Illustrative macro-investing profile exploring currencies, interest rates and global markets.",
    totalReturn: 42.8,
    monthlyReturn: 4.2,
    winRate: 67.5,
    totalTrades: 184,
    followers: 24800,
    riskLevel: "High",
    riskScore: 8,
    minCopyAmount: 100,
    assets: ["FX", "Indices", "Bonds", "Commodities"],
    maxDrawdown: -12.8,
    profitFactor: 1.72,
    sharpeRatio: 1.6,
  },
  {
    id: "2",
    name: "Cathie Wood",
    country: "United States",
    flag: "🇺🇸",
    avatar: "CW",
    strategy: "Innovation & Growth",
    description:
      "Illustrative growth profile focused on innovation, emerging technology and long-term trends.",
    totalReturn: 36.4,
    monthlyReturn: 3.8,
    winRate: 62.4,
    totalTrades: 96,
    followers: 19200,
    riskLevel: "High",
    riskScore: 9,
    minCopyAmount: 100,
    assets: ["Technology", "Healthcare", "ETFs"],
    maxDrawdown: -18.4,
    profitFactor: 1.58,
    sharpeRatio: 1.3,
  },
  {
    id: "3",
    name: "Ray Dalio",
    country: "United States",
    flag: "🇺🇸",
    avatar: "RD",
    strategy: "Risk Balancing",
    description:
      "Illustrative diversified strategy covering macroeconomic themes and multiple asset classes.",
    totalReturn: 24.6,
    monthlyReturn: 2.1,
    winRate: 70.2,
    totalTrades: 72,
    followers: 31500,
    riskLevel: "Medium",
    riskScore: 5,
    minCopyAmount: 250,
    assets: ["Equities", "Bonds", "Gold", "Currencies"],
    maxDrawdown: -7.2,
    profitFactor: 2.05,
    sharpeRatio: 2.0,
  },
  {
    id: "4",
    name: "Jim Rogers",
    country: "Singapore",
    flag: "🇸🇬",
    avatar: "JR",
    strategy: "Global Commodities",
    description:
      "Illustrative global markets profile focused on commodities and macroeconomic themes.",
    totalReturn: 21.7,
    monthlyReturn: 1.9,
    winRate: 65.8,
    totalTrades: 58,
    followers: 12600,
    riskLevel: "Medium",
    riskScore: 6,
    minCopyAmount: 200,
    assets: ["Commodities", "FX", "Agriculture"],
    maxDrawdown: -9.6,
    profitFactor: 1.86,
    sharpeRatio: 1.7,
  },
  {
    id: "5",
    name: "Mohnish Pabrai",
    country: "United States",
    flag: "🇺🇸",
    avatar: "MP",
    strategy: "Value Investing",
    description:
      "Illustrative value-investing profile focused on business fundamentals and long-term ownership.",
    totalReturn: 19.8,
    monthlyReturn: 1.6,
    winRate: 72.1,
    totalTrades: 41,
    followers: 9800,
    riskLevel: "Medium",
    riskScore: 5,
    minCopyAmount: 250,
    assets: ["Equities", "Value Stocks"],
    maxDrawdown: -8.1,
    profitFactor: 2.12,
    sharpeRatio: 1.9,
  },
  {
    id: "6",
    name: "Terry Smith",
    country: "United Kingdom",
    flag: "🇬🇧",
    avatar: "TS",
    strategy: "Quality Investing",
    description:
      "Illustrative long-term profile centred on business quality and disciplined investing.",
    totalReturn: 17.3,
    monthlyReturn: 1.4,
    winRate: 74.3,
    totalTrades: 33,
    followers: 11400,
    riskLevel: "Low",
    riskScore: 3,
    minCopyAmount: 250,
    assets: ["Equities", "Consumer", "Healthcare"],
    maxDrawdown: -6.3,
    profitFactor: 2.25,
    sharpeRatio: 2.1,
  },
  {
    id: "7",
    name: "Mark Minervini",
    country: "United States",
    flag: "🇺🇸",
    avatar: "MM",
    strategy: "Momentum Trading",
    description:
      "Illustrative momentum profile using trend strength and technical setups.",
    totalReturn: 48.2,
    monthlyReturn: 5.1,
    winRate: 66.8,
    totalTrades: 212,
    followers: 16700,
    riskLevel: "High",
    riskScore: 8,
    minCopyAmount: 100,
    assets: ["US Equities", "ETFs"],
    maxDrawdown: -14.7,
    profitFactor: 1.91,
    sharpeRatio: 1.8,
  },
  {
    id: "8",
    name: "Linda Bradford Raschke",
    country: "United States",
    flag: "🇺🇸",
    avatar: "LR",
    strategy: "Active Trading",
    description:
      "Illustrative active-trading profile featuring short-term strategies and structured trade management.",
    totalReturn: 31.5,
    monthlyReturn: 3.2,
    winRate: 69.4,
    totalTrades: 238,
    followers: 8900,
    riskLevel: "High",
    riskScore: 7,
    minCopyAmount: 100,
    assets: ["Futures", "FX", "Indices"],
    maxDrawdown: -11.9,
    profitFactor: 1.83,
    sharpeRatio: 1.7,
  },
  {
    id: "9",
    name: "Nassim Nicholas Taleb",
    country: "Lebanon / United States",
    flag: "🌍",
    avatar: "NT",
    strategy: "Risk Management",
    description:
      "Illustrative risk-focused profile exploring uncertainty, hedging and extreme market events.",
    totalReturn: 14.2,
    monthlyReturn: 1.1,
    winRate: 59.8,
    totalTrades: 47,
    followers: 14100,
    riskLevel: "Medium",
    riskScore: 6,
    minCopyAmount: 250,
    assets: ["Options", "Volatility", "Equities"],
    maxDrawdown: -5.8,
    profitFactor: 1.64,
    sharpeRatio: 1.5,
  },
  {
    id: "10",
    name: "Ashish Kacholia",
    country: "India",
    flag: "🇮🇳",
    avatar: "AK",
    strategy: "Emerging Companies",
    description:
      "Illustrative growth profile inspired by emerging-company and smaller-company investing themes.",
    totalReturn: 39.6,
    monthlyReturn: 4.0,
    winRate: 65.7,
    totalTrades: 83,
    followers: 10300,
    riskLevel: "High",
    riskScore: 8,
    minCopyAmount: 100,
    assets: ["Indian Equities", "Small Caps"],
    maxDrawdown: -16.2,
    profitFactor: 1.79,
    sharpeRatio: 1.6,
  },
  {
    id: "11",
    name: "Paul Tudor Jones",
    country: "United States",
    flag: "🇺🇸",
    avatar: "PJ",
    strategy: "Discretionary Macro",
    description:
      "Illustrative macro-trading profile spanning market trends and risk management.",
    totalReturn: 34.7,
    monthlyReturn: 3.5,
    winRate: 68.9,
    totalTrades: 129,
    followers: 21100,
    riskLevel: "High",
    riskScore: 7,
    minCopyAmount: 200,
    assets: ["Futures", "FX", "Equities"],
    maxDrawdown: -10.5,
    profitFactor: 1.88,
    sharpeRatio: 1.9,
  },
  {
    id: "12",
    name: "Masaaki Shirakawa",
    country: "Japan",
    flag: "🇯🇵",
    avatar: "MS",
    strategy: "Economic Research",
    description:
      "Illustrative macro-research profile exploring monetary policy and economic cycles.",
    totalReturn: 12.6,
    monthlyReturn: 0.9,
    winRate: 71.2,
    totalTrades: 29,
    followers: 6200,
    riskLevel: "Low",
    riskScore: 3,
    minCopyAmount: 250,
    assets: ["Macro", "Rates", "Currencies"],
    maxDrawdown: -4.9,
    profitFactor: 2.02,
    sharpeRatio: 1.8,
  },
];

const riskColors: Record<Risk, string> = {
  Low: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  Medium: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
  High: "text-rose-400 bg-rose-500/10 border-rose-500/20",
};

export default function CopyTradingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRisk, setFilterRisk] = useState("All");
  const [filterCountry, setFilterCountry] = useState("All");
  const [sortBy, setSortBy] = useState("totalReturn");
  const [watchlist, setWatchlist] = useState<Set<string>>(new Set());
  const [selectedTrader, setSelectedTrader] = useState<Trader | null>(null);

  const countries = useMemo(
    () => Array.from(new Set(TRADERS.map((t) => t.country))).sort(),
    [],
  );

  const filteredTraders = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    const filtered = TRADERS.filter((trader) => {
      const matchesSearch =
        `${trader.name} ${trader.strategy} ${trader.country} ${trader.assets.join(" ")}`
          .toLowerCase()
          .includes(query);

      const matchesRisk =
        filterRisk === "All" || trader.riskLevel === filterRisk;

      const matchesCountry =
        filterCountry === "All" || trader.country === filterCountry;

      return matchesSearch && matchesRisk && matchesCountry;
    });

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case "totalReturn":
          return b.totalReturn - a.totalReturn;
        case "monthlyReturn":
          return b.monthlyReturn - a.monthlyReturn;
        case "winRate":
          return b.winRate - a.winRate;
        case "followers":
          return b.followers - a.followers;
        case "riskScore":
          return a.riskScore - b.riskScore;
        default:
          return 0;
      }
    });
  }, [searchQuery, filterRisk, filterCountry, sortBy]);

  const toggleWatchlist = (id: string) => {
    setWatchlist((previous) => {
      const updated = new Set(previous);

      if (updated.has(id)) {
        updated.delete(id);
      } else {
        updated.add(id);
      }

      return updated;
    });
  };

  return (
    <div className="min-h-screen bg-[#070b14] p-4 text-gray-100 sm:p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 p-3">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>

            <div>
              <p className="text-xs tracking-widest text-gray-500">
                GLOBAL INVESTOR MARKETPLACE
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-2 text-xs text-amber-300">
              DATA MODE
            </span>

            <span className="rounded-full border border-white/10 px-3 py-2 text-xs text-gray-400">
              Watchlist: {watchlist.size}
            </span>
          </div>
        </header>

        {/* Hero */}
        <section className="mb-8 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
              <Globe2 size={15} />
              Global investing ideas
            </div>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Explore global investors.
              <span className="block bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                Compare strategies.
              </span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-gray-400">
              Explore illustrative profiles inspired by well-known public
              investors and traders.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
              <ShieldCheck size={18} />
              Real data disclosure
            </div>

            <p className="mt-3 text-xs leading-5 text-gray-400">
              Names identify real public figures only. All returns, win rates,
              risk scores, follower counts and trading statistics are fictional.
              These people are not represented as platform members, partners or
              endorsers.
            </p>
          </div>
        </section>

        {/* Dashboard summary */}
        <section className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: " portfolio value",
              value: "$125,840.00",
              note: "Illustrative balance",
            },
            {
              label: " monthly return",
              value: "+6.80%",
              note: "Fictional demo metric",
            },
            {
              label: "Profiles available",
              value: String(TRADERS.length),
              note: "Public-figure examples",
            },
            {
              label: "Saved watchlist",
              value: String(watchlist.size),
              note: "Current page session",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/[0.035] p-5"
            >
              <p className="text-xs text-gray-400">{item.label}</p>
              <p className="mt-3 text-2xl font-bold">{item.value}</p>
              <p className="mt-2 text-xs text-gray-500">{item.note}</p>
            </div>
          ))}
        </section>

        {/* Search and filters */}
        <section className="mb-6">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Marketplace
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Discover investor profiles
            </h2>
          </div>

          <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 lg:grid-cols-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />

              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search investors or strategies..."
                className="h-11 w-full rounded-xl border border-white/10 bg-[#0b1220] pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
              />
            </div>

            <select
              value={filterCountry}
              onChange={(e) => setFilterCountry(e.target.value)}
              className="h-11 rounded-xl border border-white/10 bg-[#0b1220] px-3 text-sm text-gray-300"
            >
              <option value="All">All countries</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>

            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="h-11 rounded-xl border border-white/10 bg-[#0b1220] px-3 text-sm text-gray-300"
            >
              <option value="All">All risk levels</option>
              <option value="Low">Low risk</option>
              <option value="Medium">Medium risk</option>
              <option value="High">High risk</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-11 rounded-xl border border-white/10 bg-[#0b1220] px-3 text-sm text-gray-300"
            >
              <option value="totalReturn">Highest return</option>
              <option value="monthlyReturn">Highest monthly return</option>
              <option value="winRate">Highest win rate</option>
              <option value="followers">Most followers</option>
              <option value="riskScore">Lowest sample risk</option>
            </select>
          </div>
        </section>

        {/* Trader cards */}
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredTraders.map((trader, index) => {
            const saved = watchlist.has(trader.id);

            return (
              <motion.div
                key={trader.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.04, 0.25) }}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] p-5 shadow-xl transition hover:-translate-y-1 hover:border-emerald-500/30"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400/30 to-cyan-400/30 font-bold text-emerald-200">
                      {trader.avatar}
                    </div>

                    <div>
                      <h3 className="font-bold text-white">{trader.name}</h3>

                      <p className="mt-1 text-xs text-gray-500">
                        {trader.flag} {trader.country}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {trader.strategy}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-lg border px-2 py-1 text-xs ${riskColors[trader.riskLevel]}`}
                  >
                    {trader.riskLevel}*
                  </span>
                </div>

                <p className="mb-4 min-h-10 text-xs leading-5 text-gray-400">
                  {trader.description}
                </p>

                <div className="mb-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs text-gray-500"> total return*</p>

                  <p className="mt-1 text-2xl font-bold text-emerald-400">
                    +{trader.totalReturn.toFixed(1)}%
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    Monthly return:{" "}
                    <span className="text-cyan-300">
                      +{trader.monthlyReturn.toFixed(1)}%
                    </span>
                  </p>
                </div>

                <div className="mb-4 grid grid-cols-2 gap-3">
                  {[
                    ["Win rate*", `${trader.winRate}%`],
                    ["Trades*", trader.totalTrades.toLocaleString()],
                    ["Profit factor*", trader.profitFactor.toFixed(2)],
                    ["Sharpe ratio*", trader.sharpeRatio.toFixed(1)],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-lg border border-white/10 bg-white/[0.03] p-3"
                    >
                      <p className="text-xs text-gray-500">{label}</p>
                      <p className="mt-1 font-semibold">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="mb-4 flex flex-wrap gap-2">
                  {trader.assets.map((asset) => (
                    <span
                      key={asset}
                      className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-gray-300"
                    >
                      {asset}
                    </span>
                  ))}
                </div>

                <div className="mb-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Users size={14} />
                    {trader.followers.toLocaleString()} demo followers*
                  </span>

                  <span>Min: {formatMoney(trader.minCopyAmount)}</span>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedTrader(trader)}
                    className="flex-1 border-white/20 bg-white/5 text-gray-200 hover:bg-white/10"
                  >
                    View details
                  </Button>

                  <Button
                    onClick={() => toggleWatchlist(trader.id)}
                    className="flex-1 bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                  >
                    <Star
                      className={`mr-2 h-4 w-4 ${saved ? "fill-current" : ""}`}
                    />
                    {saved ? "Saved" : "Watchlist"}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </section>

        {filteredTraders.length === 0 && (
          <div className="py-14 text-center">
            <Search className="mx-auto h-10 w-10 text-gray-500" />
            <p className="mt-3 font-semibold">No profiles found</p>
            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or filters.
            </p>

            <Button
              variant="outline"
              className="mt-4 border-white/20"
              onClick={() => {
                setSearchQuery("");
                setFilterRisk("All");
                setFilterCountry("All");
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>

      {/* Investor details modal */}
      {selectedTrader && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedTrader(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0c1422] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold">{selectedTrader.name}</h3>

                <p className="mt-1 text-xs text-gray-400">
                  {selectedTrader.flag} {selectedTrader.country} ·{" "}
                  {selectedTrader.strategy}
                </p>
              </div>

              <button
                onClick={() => setSelectedTrader(null)}
                aria-label="Close details"
                className="rounded-lg p-2 text-gray-400 hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-5 text-amber-200">
              Illustrative profile only. This public figure is represented as a
              platform member, partner or endorser.
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/5 p-3">
                <p className="text-xs text-gray-500"> return*</p>
                <p className="mt-1 text-xl font-bold text-emerald-400">
                  +{selectedTrader.totalReturn.toFixed(1)}%
                </p>
              </div>

              <div className="rounded-xl bg-white/5 p-3">
                <p className="text-xs text-gray-500">Monthly return*</p>
                <p className="mt-1 text-xl font-bold text-cyan-400">
                  +{selectedTrader.monthlyReturn.toFixed(1)}%
                </p>
              </div>

              <div className="rounded-xl bg-white/5 p-3">
                <p className="text-xs text-gray-500"> drawdown*</p>
                <p className="mt-1 text-xl font-bold text-rose-400">
                  {selectedTrader.maxDrawdown.toFixed(1)}%
                </p>
              </div>

              <div className="rounded-xl bg-white/5 p-3">
                <p className="text-xs text-gray-500">Sample risk score*</p>
                <p className="mt-1 text-xl font-bold">
                  {selectedTrader.riskScore}/10
                </p>
              </div>
            </div>

            <Button
              onClick={() => toggleWatchlist(selectedTrader.id)}
              className="mt-5 w-full bg-emerald-500 text-slate-950 hover:bg-emerald-400"
            >
              <Star className="mr-2 h-4 w-4" />
              {watchlist.has(selectedTrader.id)
                ? "Remove from watchlist"
                : "Add to  watchlist"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
