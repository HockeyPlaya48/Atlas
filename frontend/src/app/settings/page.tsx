"use client";

import Link from "next/link";

export default function Settings() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-4xl items-center gap-4 px-6 py-4">
          <Link
            href="/dashboard"
            className="text-sm text-zinc-500 hover:text-white transition-colors"
          >
            &larr; Back
          </Link>
          <span className="text-zinc-700">/</span>
          <span className="text-sm font-medium">Settings</span>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-8">
        <h1 className="text-2xl font-bold">Settings</h1>

        {/* Profile */}
        <section className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Profile</h2>
          <div className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div>
              <label className="text-xs text-zinc-500">Name</label>
              <input
                type="text"
                placeholder="Tyler Kenney"
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-zinc-500">Email</label>
              <input
                type="email"
                placeholder="tyler@example.com"
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Channels */}
        <section className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Connected Channels</h2>
          <div className="space-y-3">
            {[
              {
                name: "Telegram",
                icon: "✈️",
                status: "Not connected",
                connected: false,
              },
              {
                name: "WhatsApp",
                icon: "💬",
                status: "Not connected",
                connected: false,
              },
              {
                name: "Email",
                icon: "📧",
                status: "Not connected",
                connected: false,
              },
            ].map((channel) => (
              <div
                key={channel.name}
                className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{channel.icon}</span>
                  <div>
                    <p className="text-sm font-medium">{channel.name}</p>
                    <p className="text-xs text-zinc-500">{channel.status}</p>
                  </div>
                </div>
                <button
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    channel.connected
                      ? "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                      : "bg-blue-500/10 text-blue-400 hover:bg-blue-500/20"
                  }`}
                >
                  {channel.connected ? "Disconnect" : "Connect"}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Plan */}
        <section className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Plan & Billing</h2>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Free Plan</p>
                <p className="mt-1 text-sm text-zinc-500">
                  3 agents, 10 tasks/day
                </p>
              </div>
              <button className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200 transition-colors">
                Upgrade to Pro
              </button>
            </div>
          </div>
        </section>

        {/* Agent Schedule */}
        <section className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Agent Schedule</h2>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <p className="text-sm text-zinc-400">
              Set when your agents should check in with updates.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { label: "Morning briefing", time: "7:00 AM" },
                { label: "Midday update", time: "12:00 PM" },
                { label: "Evening summary", time: "6:00 PM" },
                { label: "Weekly report", time: "Friday 5 PM" },
              ].map((schedule) => (
                <div
                  key={schedule.label}
                  className="flex items-center justify-between rounded-lg border border-zinc-700 p-3"
                >
                  <span className="text-sm">{schedule.label}</span>
                  <span className="text-xs text-zinc-500">{schedule.time}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
