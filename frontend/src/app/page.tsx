"use client";

import { useState } from "react";
import { AGENTS } from "@/lib/agents";

const FEATURES = [
  {
    icon: "⚡",
    title: "Proactive, Not Reactive",
    description:
      "Your agents reach out to YOU with completed work. No prompting required.",
  },
  {
    icon: "🌐",
    title: "Life-Wide Coverage",
    description:
      "Fitness, finances, content, sales, development — all handled by your crew.",
  },
  {
    icon: "🏢",
    title: "Virtual Office",
    description:
      "Watch your agents work in a gamified dashboard. See real-time progress.",
  },
  {
    icon: "🤝",
    title: "Agents Collaborate",
    description:
      "Your content agent coordinates with your lead agent automatically.",
  },
];

const PRICING = [
  {
    tier: "Free",
    price: "$0",
    period: "/mo",
    description: "Get started with 3 agents",
    features: [
      "3 starter agents",
      "10 tasks per day",
      "Telegram delivery",
      "Basic dashboard",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    tier: "Pro",
    price: "$29",
    period: "/mo",
    description: "Unlock your full workforce",
    features: [
      "7 agents",
      "Unlimited tasks",
      "All channels",
      "Priority processing",
      "Agent history & analytics",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    tier: "Business",
    price: "$99",
    period: "/mo",
    description: "Your AI-powered company",
    features: [
      "11+ agents",
      "Super Agent (CEO briefings)",
      "API access",
      "Team features",
      "Custom agents",
    ],
    cta: "Contact Us",
    highlighted: false,
  },
];

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Save to Supabase
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight">
              Atlas
            </span>
            <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-xs font-medium text-blue-400">
              Beta
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="text-sm text-zinc-400 hover:text-white transition-colors">Features</a>
            <a href="#agents" className="text-sm text-zinc-400 hover:text-white transition-colors">Agents</a>
            <a href="#pricing" className="text-sm text-zinc-400 hover:text-white transition-colors">Pricing</a>
            <a
              href="#waitlist"
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200 transition-colors"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 pt-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-block rounded-full border border-zinc-700 bg-zinc-900 px-4 py-1.5 text-sm text-zinc-300">
            Shopify gave everyone a store. Atlas gives everyone a company.
          </div>
          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight sm:text-7xl">
            Your AI Workforce.
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              No Code. No Prompts.
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-400 sm:text-xl">
            Get your own team of AI agents that work for you proactively.
            Fitness, content, finances, sales — your agents handle it and
            report back. Just check your dashboard.
          </p>

          {/* Waitlist Form */}
          <div id="waitlist" className="mx-auto max-w-md">
            {submitted ? (
              <div className="rounded-2xl border border-green-500/20 bg-green-500/10 p-6">
                <p className="text-lg font-medium text-green-400">
                  You&apos;re on the list.
                </p>
                <p className="mt-1 text-sm text-zinc-400">
                  We&apos;ll notify you when Atlas is ready.
                </p>
              </div>
            ) : (
              <form onSubmit={handleWaitlist} className="flex gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 rounded-full border border-zinc-700 bg-zinc-900 px-5 py-3 text-white placeholder-zinc-500 focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-white px-6 py-3 font-medium text-black hover:bg-zinc-200 transition-colors"
                >
                  Join Waitlist
                </button>
              </form>
            )}
          </div>

          {/* Agent Preview */}
          <div className="mt-16 grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-10">
            {AGENTS.map((agent) => (
              <div
                key={agent.id}
                className="group flex flex-col items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900/50 p-3 transition-all hover:border-zinc-600 hover:bg-zinc-900"
              >
                <span className="text-2xl">{agent.icon}</span>
                <span className="text-[10px] text-zinc-500 group-hover:text-zinc-300 transition-colors">
                  {agent.name.split(" ")[0]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold sm:text-4xl">
            Not a chatbot. A workforce.
          </h2>
          <p className="mx-auto mb-16 max-w-xl text-center text-zinc-400">
            Your agents don&apos;t wait for instructions. They work proactively
            and deliver results to your Telegram, WhatsApp, or dashboard.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8"
              >
                <span className="text-3xl">{feature.icon}</span>
                <h3 className="mt-4 text-xl font-semibold">{feature.title}</h3>
                <p className="mt-2 text-zinc-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agents */}
      <section id="agents" className="py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold sm:text-4xl">
            Meet Your Agents
          </h2>
          <p className="mx-auto mb-16 max-w-xl text-center text-zinc-400">
            Every agent is specialized. They know their domain inside out and
            collaborate with each other automatically.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AGENTS.map((agent) => (
              <div
                key={agent.id}
                className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-600"
              >
                {agent.tier !== "free" && (
                  <span className="absolute right-4 top-4 rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-medium uppercase text-zinc-400">
                    {agent.tier}
                  </span>
                )}
                <span className="text-4xl">{agent.icon}</span>
                <h3 className="mt-3 text-lg font-semibold">{agent.name}</h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {agent.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-16 text-center text-3xl font-bold sm:text-4xl">
            How It Works
          </h2>
          <div className="space-y-12">
            {[
              {
                step: "01",
                title: "Answer 5 questions",
                description:
                  "Tell us about your goals, schedule, and what matters most. Takes 2 minutes.",
              },
              {
                step: "02",
                title: "Your office spins up",
                description:
                  "We match you with the right agents and configure them for your life.",
              },
              {
                step: "03",
                title: "Connect your channels",
                description:
                  "Link Telegram, WhatsApp, or email. Your agents deliver results where you already are.",
              },
              {
                step: "04",
                title: "Check your dashboard",
                description:
                  "Watch your agents work, review completed tasks, and see your progress — all in one place.",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-sm font-bold text-blue-400">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-1 text-zinc-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold sm:text-4xl">
            Simple Pricing
          </h2>
          <p className="mx-auto mb-16 max-w-xl text-center text-zinc-400">
            Start free. Upgrade when your agents prove their value.
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {PRICING.map((plan) => (
              <div
                key={plan.tier}
                className={`rounded-2xl border p-8 ${
                  plan.highlighted
                    ? "border-blue-500 bg-blue-500/5"
                    : "border-zinc-800 bg-zinc-900/50"
                }`}
              >
                <h3 className="text-lg font-semibold">{plan.tier}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-zinc-400">{plan.period}</span>
                </div>
                <p className="mt-2 text-sm text-zinc-400">
                  {plan.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-zinc-300"
                    >
                      <span className="text-green-400">+</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={`mt-8 w-full rounded-full py-3 text-sm font-medium transition-colors ${
                    plan.highlighted
                      ? "bg-white text-black hover:bg-zinc-200"
                      : "border border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready to hire your AI workforce?
          </h2>
          <p className="mt-4 text-zinc-400">
            Join the waitlist. Be the first to get your agents.
          </p>
          <a
            href="#waitlist"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-medium text-black hover:bg-zinc-200 transition-colors"
          >
            Join the Waitlist
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="text-sm text-zinc-500">
            Atlas &copy; {new Date().getFullYear()}
          </span>
          <div className="flex gap-4">
            <a href="#" className="text-sm text-zinc-500 hover:text-white transition-colors">
              Twitter
            </a>
            <a href="#" className="text-sm text-zinc-500 hover:text-white transition-colors">
              Discord
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
