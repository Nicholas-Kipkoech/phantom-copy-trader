"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  LineChart,
  Lock,
  ShieldCheck,
  Users,
  Zap,
  CheckCircle,
  Globe,
  Copy,
  BarChart3,
  Target,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  PieChart,
  Repeat,
  BrainCircuit,
  BriefcaseBusiness,
  CalendarDays,
  Activity,
  ChartNoAxesCombined,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import Link from "next/link";

/* -------------------------------------------------------------------------- */
/*                                BRAND LOGO                                  */
/* -------------------------------------------------------------------------- */

function PhantomCoinsTraderLogo({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Phantom Coins Trader home"
      className="flex items-center gap-3 shrink-0"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-slate-950">
        <BrainCircuit className="h-6 w-6" />
      </div>
      <span
        className={`font-bold tracking-tight ${footer ? "text-xl" : "text-lg sm:text-xl"}`}
      >
        Phantom <span className="text-cyan-400">Coins Trader</span>
      </span>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  CONTENT                                   */
/* -------------------------------------------------------------------------- */

const HERO_FEATURES = [
  "AI-assisted crypto trading",
  "SOL · ETH · BTC",
  "Risk controls you configure",
];

const CORE_FEATURES = [
  {
    icon: <BrainCircuit className="h-10 w-10 text-emerald-400" />,
    title: "AI Crypto Automation",
    text: "Configure an automated strategy to monitor crypto markets and act on signals. Connect a supported exchange or wallet integration before enabling live orders.",
  },
  {
    icon: <PieChart className="h-10 w-10 text-emerald-400" />,
    title: "Multi-Asset Portfolio",
    text: "Track Bitcoin, Ethereum and Solana together. Review balances, allocation, trade history and portfolio performance in one place.",
  },
];

const PLATFORM_FEATURES = [
  {
    icon: <BarChart3 className="h-10 w-10 text-emerald-400" />,
    title: "Portfolio Analytics",
    text: "Understand your portfolio performance, asset allocation, historical returns and investment exposure.",
  },
  {
    icon: <LineChart className="h-10 w-10 text-cyan-400" />,
    title: "Crypto Market Insights",
    text: "Monitor BTC, ETH and SOL price movements, volatility and market signals with data from connected providers.",
  },
  {
    icon: <Users className="h-10 w-10 text-emerald-400" />,
    title: "AI Trading Strategies",
    text: "Review strategy rules, signal history and risk settings before deciding whether to enable automated execution.",
  },
  {
    icon: <Lock className="h-10 w-10 text-emerald-400" />,
    title: "Account Security",
    text: "Access your account through secure authentication and carefully managed account permissions.",
  },
  {
    icon: <Zap className="h-10 w-10 text-cyan-400" />,
    title: "Automated Trade Controls",
    text: "Set trade limits, position sizing, stop conditions and automation preferences in your dashboard.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Create Your Account",
    description: "Register and create your Phantom Coins Trader account.",
    icon: <Users className="h-8 w-8" />,
  },
  {
    step: "02",
    title: "Set Your Goals",
    description:
      "Choose Bitcoin, Ethereum or Solana and set your preferred risk limits.",
    icon: <Target className="h-8 w-8" />,
  },
  {
    step: "03",
    title: "Choose a Strategy",
    description:
      "Configure an AI trading strategy and review its rules before activation.",
    icon: <Copy className="h-8 w-8" />,
  },
  {
    step: "04",
    title: "Automate Your Plan",
    description:
      "Connect a supported trading provider, enable automation and monitor executed trades.",
    icon: <TrendingUp className="h-8 w-8" />,
  },
];

const FAQ_ITEMS = [
  {
    q: "Which cryptocurrencies can I trade?",
    a: "Phantom Coins Trader is designed for Bitcoin (BTC), Ethereum (ETH) and Solana (SOL). Actual execution depends on the exchange, wallet and network integrations you configure.",
  },
  {
    q: "How does automated trading work?",
    a: "The trading engine can monitor market data, evaluate configured strategy signals and submit orders through a supported exchange API. Live trading requires a properly connected execution provider.",
  },
  {
    q: "Do I need to share my wallet seed phrase?",
    a: "Never share your recovery phrase or private keys with a website or trading service. Use secure wallet connections or restricted API keys that cannot withdraw funds.",
  },
  {
    q: "Can I control trading risk?",
    a: "Risk controls may include position sizing, maximum exposure, stop conditions and a pause switch. These can reduce risk but cannot eliminate losses or market volatility.",
  },
  {
    q: "Are profits guaranteed?",
    a: "No. Cryptocurrency prices are volatile and automated strategies can lose money. Past performance and AI signals do not guarantee future results.",
  },
];

const INVESTMENT_CATEGORIES = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    category: "Digital Asset",
    description:
      "Monitor and configure trading for the original cryptocurrency.",
    icon: "₿",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    category: "Digital Asset",
    description:
      "Track Ethereum market signals and automated strategy activity.",
    icon: "Ξ",
  },
  {
    symbol: "SOL",
    name: "Solana",
    category: "Digital Asset",
    description: "Follow Solana market movements and strategy signals.",
    icon: "◎",
  },
  {
    symbol: "AI",
    name: "Smart Execution",
    category: "Automation",
    description:
      "Set your rules, monitor activity and manage automation controls.",
    icon: "AI",
  },
];

/* -------------------------------------------------------------------------- */
/*                               LANDING PAGE                                 */
/* -------------------------------------------------------------------------- */

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#07131A] text-white">
      {/* NAVIGATION */}

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#07131A]/90 backdrop-blur-xl">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <PhantomCoinsTraderLogo />

            <div className="hidden items-center gap-6 md:flex">
              <Link
                href="#features"
                className="text-sm text-gray-300 transition hover:text-emerald-400"
              >
                Features
              </Link>

              <Link
                href="#markets"
                className="text-sm text-gray-300 transition hover:text-emerald-400"
              >
                Markets
              </Link>

              <Link
                href="#automation"
                className="text-sm text-gray-300 transition hover:text-emerald-400"
              >
                Automation
              </Link>

              <Link
                href="#how-it-works"
                className="text-sm text-gray-300 transition hover:text-emerald-400"
              >
                How It Works
              </Link>

              <Link
                href="#faq"
                className="text-sm text-gray-300 transition hover:text-emerald-400"
              >
                FAQ
              </Link>

              <Link href="/login">
                <Button
                  variant="outline"
                  className="border-white/20 bg-white/5 text-white hover:bg-white/10"
                >
                  Sign In
                </Button>
              </Link>

              <Link href="/register">
                <Button className="bg-emerald-500 text-slate-950 transition hover:bg-emerald-400">
                  Explore More
                </Button>
              </Link>
            </div>

            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
              className="rounded-lg p-2 transition hover:bg-white/10 md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="space-y-2 border-t border-white/10 pb-5 pt-4 md:hidden">
              {[
                ["Features", "#features"],
                ["Markets", "#markets"],
                ["Automation", "#automation"],
                ["How It Works", "#how-it-works"],
                ["FAQ", "#faq"],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  className="block rounded-lg px-3 py-3 text-gray-300 transition hover:bg-white/5 hover:text-emerald-400"
                >
                  {label}
                </Link>
              ))}

              <div className="grid grid-cols-2 gap-3 pt-3">
                <Link href="/login" onClick={closeMenu}>
                  <Button
                    variant="outline"
                    className="w-full border-white/20 bg-white/5 text-white"
                  >
                    Sign In
                  </Button>
                </Link>

                <Link href="/register" onClick={closeMenu}>
                  <Button className="w-full bg-emerald-500 text-slate-950 hover:bg-emerald-400">
                    Explore More
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* HERO */}

      <section className="relative px-6 pb-28 pt-40 text-center">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/4 top-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px]" />
        </div>

        <div className="relative mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400"
          >
            <Activity className="h-4 w-4" />
            AI-powered crypto trading tools
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-extrabold leading-tight sm:text-6xl lg:text-7xl"
          >
            Trade Crypto Smarter.
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Automate BTC, ETH & SOL.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-gray-300"
          >
            Discover stock investment strategies, explore portfolios and
            experiment with automated investing tools. Understand the markets
            and track your progress with Phantom Coins Trader.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"
          >
            <Link href="/register">
              <Button className="w-full rounded-xl bg-emerald-500 px-8 py-6 text-lg font-semibold text-slate-950 transition hover:bg-emerald-400 sm:w-auto">
                Create Account
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            <Link href="#features">
              <Button
                variant="outline"
                className="w-full rounded-xl border-white/20 bg-white/5 px-8 py-6 text-lg text-white hover:bg-white/10 sm:w-auto"
              >
                Explore Features
              </Button>
            </Link>
          </motion.div>

          <div className="mt-10 flex flex-wrap justify-center gap-5 text-sm text-gray-400">
            {HERO_FEATURES.map((feature) => (
              <span key={feature} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                {feature}
              </span>
            ))}
          </div>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-gray-400">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            Live execution requires a supported provider connection
          </div>
        </div>
      </section>

      {/* VALUE PROPOSITION */}

      <section className="border-y border-white/10 bg-[#10232B]/70 px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {[
            {
              icon: <ChartNoAxesCombined className="h-7 w-7" />,
              title: "Understand Your Portfolio",
              text: "See real holdings, allocations and performance in one place.",
            },
            {
              icon: <Repeat className="h-7 w-7" />,
              title: "Build Investing Habits",
              text: "Experiment with recurring contributions and investment preferences.",
            },
            {
              icon: <BrainCircuit className="h-7 w-7" />,
              title: "Make Informed Decisions",
              text: "Explore investment strategies with useful market information.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                {item.icon}
              </div>

              <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CORE FEATURES */}

      <section id="features" className="bg-[#0D1B22] px-6 py-24">
        <div className="mx-auto max-w-6xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
            <Zap className="h-4 w-4" />
            Platform Features
          </div>

          <h2 className="mb-5 text-3xl font-bold sm:text-4xl">
            Tools for Automated Crypto Trading
          </h2>

          <p className="mx-auto mb-14 max-w-2xl text-gray-400">
            A modern platform for exploring stocks, managing portfolios equiped
            with automated investment strategies.
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            {CORE_FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#172B34] to-[#0D1B22] p-8 transition-all hover:border-emerald-500/50"
              >
                <div className="mb-5 inline-flex rounded-xl bg-white/5 p-4">
                  {feature.icon}
                </div>

                <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>

                <p className="text-sm leading-relaxed text-gray-400">
                  {feature.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MARKETS */}

      <section id="markets" className="bg-[#07131A] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INVESTMENT_CATEGORIES.map((asset, i) => (
              <motion.div
                key={asset.symbol}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-emerald-500/40 hover:bg-white/[0.07]"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-xl font-bold text-slate-950">
                    {asset.icon}
                  </div>

                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-400">
                    {asset.category}
                  </span>
                </div>

                <div className="text-2xl font-bold">{asset.symbol}</div>
                <div className="mt-1 text-sm text-gray-400">{asset.name}</div>

                <p className="mt-4 text-sm text-gray-500">
                  {asset.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AUTOMATION */}

      <section
        id="automation"
        className="bg-gradient-to-b from-[#10232B] to-[#07131A] px-6 py-24"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
              <Zap className="h-4 w-4" />
              Automated Investing Platform
            </div>

            <h2 className="mb-6 text-3xl font-bold leading-tight sm:text-4xl">
              Automate Your Crypto Strategy
            </h2>

            <p className="mb-8 leading-relaxed text-gray-400">
              Explore automated portfolio strategies in a real market
              environment. Configure investment preferences, invest with
              allocation rules and monitor how your portfolio responds to market
              movements by placing real trades.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: <CalendarDays className="h-6 w-6" />,
                  title: "Scheduled Contributions",
                  text: "Experiment with recurring investment schedules.",
                },
                {
                  icon: <PieChart className="h-6 w-6" />,
                  title: "Portfolio Allocation",
                  text: "Set and experiment with target allocations.",
                },
                {
                  icon: <Activity className="h-6 w-6" />,
                  title: "Portfolio Monitoring",
                  text: "Review  portfolio activity and allocation changes.",
                },
                {
                  icon: <ShieldCheck className="h-6 w-6" />,
                  title: "Investment Controls",
                  text: "Experiment with investment limits and risk preferences.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="mb-1 font-semibold">{item.title}</h3>
                    <p className="text-sm text-gray-400">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/register" className="mt-9 inline-block">
              <Button className="rounded-xl bg-emerald-500 px-7 py-6 text-slate-950 transition hover:bg-emerald-400">
                Explore More
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* INVESTMENT PLAN VISUAL */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">
                  Crypto automation overview
                </p>
                <h3 className="mt-1 text-2xl font-bold">Crypto Portfolio</h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <BriefcaseBusiness className="h-6 w-6" />
              </div>
            </div>

            <div className="mb-5 rounded-2xl border border-white/10 bg-black/40 p-5">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm text-gray-400">
                  Illustrative asset allocation
                </p>
                <span className="text-xs text-emerald-400">Live</span>
              </div>

              <div className="flex h-4 gap-1 overflow-hidden rounded-full">
                <div className="w-[50%] bg-emerald-400" />
                <div className="w-[30%] bg-cyan-400" />
                <div className="w-[20%] bg-blue-400" />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  ["Stocks", "50%", "bg-emerald-400"],
                  ["ETFs", "30%", "bg-cyan-400"],
                  ["Other", "20%", "bg-blue-400"],
                ].map(([name, value, color]) => (
                  <div key={name}>
                    <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
                      <span className={`h-2 w-2 rounded-full ${color}`} />
                      {name}
                    </div>

                    <p className="text-lg font-bold">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-white/5 p-4">
                <div className="flex items-center gap-3">
                  <CalendarDays className="h-5 w-5 text-emerald-400" />

                  <div>
                    <p className="text-sm font-medium">Recurring plan</p>
                    <p className="text-xs text-gray-500">
                      Strategy preferences
                    </p>
                  </div>
                </div>

                <span className="text-xs text-emerald-400">Configurable</span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-white/5 p-4">
                <div className="flex items-center gap-3">
                  <Repeat className="h-5 w-5 text-cyan-400" />

                  <div>
                    <p className="text-sm font-medium">Portfolio review</p>
                    <p className="text-xs text-gray-500">Market monitoring</p>
                  </div>
                </div>

                <span className="text-xs text-cyan-400">Trackable</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PLATFORM FEATURES */}

      <section className="bg-[#07131A] px-6 py-24">
        <div className="mx-auto max-w-6xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
            <ShieldCheck className="h-4 w-4" />
            Powerful Tools
          </div>

          <h2 className="mb-5 text-3xl font-bold sm:text-4xl">
            Built for Modern Investors
          </h2>

          <p className="mx-auto mb-12 max-w-2xl text-gray-400">
            Tools to help you understand, organize and monitor your investments.
          </p>

          <div className="grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border border-white/10 bg-[#10232B]/60 p-7 transition hover:border-emerald-500/40"
              >
                <div className="mb-5">{feature.icon}</div>

                <h3 className="mb-3 text-lg font-semibold">{feature.title}</h3>

                <p className="text-sm leading-relaxed text-gray-400">
                  {feature.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section
        id="how-it-works"
        className="border-y border-white/10 bg-[#10232B]/60 px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
              <Activity className="h-4 w-4" />
              Getting Started
            </div>

            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              How It Works
            </h2>

            <p className="text-gray-400">
              A simple starting point for exploring investment strategies.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-emerald-500/40"
              >
                <div className="mb-5 text-sm font-bold text-emerald-400">
                  STEP {step.step}
                </div>

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-slate-950">
                  {step.icon}
                </div>

                <h3 className="mb-3 text-lg font-semibold">{step.title}</h3>

                <p className="text-sm leading-relaxed text-gray-400">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COPY INVESTING */}

      <section className="bg-[#07131A] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
              <Copy className="h-4 w-4" />
              Strategy Exploration
            </div>

            <h2 className="mb-5 text-3xl font-bold sm:text-4xl">
              Explore Copy Investing
            </h2>

            <p className="mx-auto max-w-2xl text-gray-400">
              Learn about different investment approaches and understand how
              portfolios can be structured around the crypto market.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#10232B]/70 p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <Users className="h-7 w-7" />
              </div>

              <h3 className="mb-4 text-2xl font-bold">
                Discover Investment Strategies
              </h3>

              <p className="mb-6 leading-relaxed text-gray-400">
                Explore different approaches to investing. Review example
                holdings, sector exposure, portfolio concentration and
                historical performance where reliable data is available.
              </p>

              <ul className="space-y-3 text-sm text-gray-400">
                {[
                  "Portfolio holdings and allocation",
                  "Historical performance information",
                  "Investment strategy comparisons",
                  "Risk and concentration information",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#10232B]/70 p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <Copy className="h-7 w-7" />
              </div>

              <h3 className="mb-4 text-2xl font-bold">
                Experiment with Copy Strategies
              </h3>

              <p className="mb-6 leading-relaxed text-gray-400">
                Experiment with following an investment strategy in a live
                environment. Explore how allocation choices and portfolio
                changes can affect live results.
              </p>

              <ul className="space-y-3 text-sm text-gray-400">
                {[
                  "Review example portfolio holdings",
                  "Experiment with investment allocation",
                  "Configure live investment limits",
                  "Monitor live portfolio activity",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 shrink-0 text-cyan-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}

      <section id="faq" className="bg-[#10232B]/60 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
              <BrainCircuit className="h-4 w-4" />
              Help Center
            </div>

            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              Frequently Asked Questions
            </h2>

            <p className="text-gray-400">
              Understand Phantom Coins Trader and how simulated automated
              investing works.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item, i) => (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]"
              >
                <button
                  type="button"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left transition hover:bg-white/5"
                >
                  <span className="pr-4 font-semibold">{item.q}</span>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-emerald-400 transition-transform ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === i && (
                  <div className="border-t border-white/10 px-6 pb-5 pt-4 text-sm leading-relaxed text-gray-400">
                    {item.a}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}

      <section className="relative overflow-hidden bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-emerald-500/10 px-6 py-24">
        <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">
              <TrendingUp className="h-8 w-8 text-slate-950" />
            </div>

            <h2 className="mb-5 text-3xl font-bold sm:text-4xl">
              Start with Phantom Coins Trader
            </h2>

            <p className="mx-auto mb-8 max-w-2xl text-gray-300">
              Explore crypto market opportunities, understand portfolio
              strategies and experiment with automated investing in a live
              environment.
            </p>

            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/register">
                <Button className="w-full rounded-xl bg-emerald-500 px-8 py-6 text-lg text-slate-950 transition hover:bg-emerald-400 sm:w-auto">
                  Create Account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>

              <Link href="/login">
                <Button
                  variant="outline"
                  className="w-full rounded-xl border-white/20 bg-white/5 px-8 py-6 text-white hover:bg-white/10 sm:w-auto"
                >
                  Sign In
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-white/10 bg-[#07131A] px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-4">
            {/* BRAND */}

            <div>
              <div className="mb-5">
                <PhantomCoinsTraderLogo footer />
              </div>

              <p className="text-sm leading-relaxed text-gray-400">
                Your portfolio. On autopilot. Explore crypto strategies,
                automated portfolio and market insights with Phantom Coins
                Trader.
              </p>
            </div>

            {/* PLATFORM */}

            <div>
              <h4 className="mb-4 font-semibold">Platform</h4>

              <ul className="space-y-3 text-sm text-gray-400">
                <li>
                  <Link
                    href="/dashboard"
                    className="transition hover:text-emerald-400"
                  >
                    Dashboard
                  </Link>
                </li>

                <li>
                  <Link
                    href="/dashboard/portfolio"
                    className="transition hover:text-emerald-400"
                  >
                    Portfolio
                  </Link>
                </li>

                <li>
                  <Link
                    href="/dashboard/copy-trading"
                    className="transition hover:text-emerald-400"
                  >
                    Copy Investing
                  </Link>
                </li>
              </ul>
            </div>

            {/* COMPANY */}

            <div>
              <h4 className="mb-4 font-semibold">Company</h4>

              <ul className="space-y-3 text-sm text-gray-400">
                <li>
                  <Link
                    href="/legal"
                    className="transition hover:text-emerald-400"
                  >
                    Legal
                  </Link>
                </li>

                <li>
                  <Link
                    href="/dashboard/support"
                    className="transition hover:text-emerald-400"
                  >
                    Support
                  </Link>
                </li>

                <li>
                  <Link
                    href="/legal#privacy"
                    className="transition hover:text-emerald-400"
                  >
                    Privacy Policy
                  </Link>
                </li>

                <li>
                  <Link
                    href="/legal#terms"
                    className="transition hover:text-emerald-400"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            {/* GET STARTED */}

            <div>
              <h4 className="mb-4 font-semibold">Get Started</h4>

              <ul className="space-y-3 text-sm text-gray-400">
                <li>
                  <Link
                    href="/register"
                    className="transition hover:text-emerald-400"
                  >
                    Create Account
                  </Link>
                </li>

                <li>
                  <Link
                    href="/login"
                    className="transition hover:text-emerald-400"
                  >
                    Sign In
                  </Link>
                </li>

                <li>
                  <Link
                    href="/dashboard/portfolio"
                    className="transition hover:text-emerald-400"
                  >
                    Crypto Portfolio
                  </Link>
                </li>

                <li>
                  <Link
                    href="/dashboard/automation"
                    className="transition hover:text-emerald-400"
                  >
                    Investment Plans
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Phantom Coins Trader. All rights
              reserved.
            </p>

            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-emerald-400" />
              <span>Crypto markets · Automated trading</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
