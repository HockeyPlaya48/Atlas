"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AGENTS } from "@/lib/agents";
import { Agent, Activity, AgentStatus } from "@/types";

const STATUS_STYLES: Record<AgentStatus, { dot: string; label: string }> = {
  idle: { dot: "bg-zinc-500", label: "Idle" },
  working: { dot: "bg-green-500 animate-pulse", label: "Working" },
  completed: { dot: "bg-blue-500", label: "Done" },
  error: { dot: "bg-red-500", label: "Error" },
  offline: { dot: "bg-zinc-700", label: "Offline" },
};

const DEMO_ACTIVITIES: Activity[] = [
  {
    id: "1",
    agentId: "fitness-coach",
    agentName: "Fitness Coach",
    agentIcon: "💪",
    action: "Generated tomorrow's workout plan and meal prep list",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
  },
  {
    id: "2",
    agentId: "content-writer",
    agentName: "Content Writer",
    agentIcon: "✍️",
    action: "Drafted 3 Twitter posts based on your recent notes",
    timestamp: new Date(Date.now() - 1000 * 60 * 23),
  },
  {
    id: "3",
    agentId: "finance-scout",
    agentName: "Finance Scout",
    agentIcon: "📊",
    action: "Found $47/mo in unused subscriptions you can cancel",
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
  },
  {
    id: "4",
    agentId: "content-writer",
    agentName: "Content Writer",
    agentIcon: "✍️",
    action: "Published LinkedIn post — 340 impressions so far",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
  },
  {
    id: "5",
    agentId: "fitness-coach",
    agentName: "Fitness Coach",
    agentIcon: "💪",
    action: "Logged yesterday's workout: Push day completed (streak: 12 days)",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
];

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function AgentCard({ agent }: { agent: Agent }) {
  const style = STATUS_STYLES[agent.status];
  const isActive = agent.status !== "offline";

  return (
    <div
      className={`rounded-2xl border p-5 transition-all ${
        isActive
          ? "border-zinc-700 bg-zinc-900 hover:border-zinc-500"
          : "border-zinc-800/50 bg-zinc-900/30 opacity-60"
      }`}
    >
      <div className="flex items-start justify-between">
        <span className="text-3xl">{agent.icon}</span>
        <div className="flex items-center gap-1.5">
          <div className={`h-2 w-2 rounded-full ${style.dot}`} />
          <span className="text-xs text-zinc-500">{style.label}</span>
        </div>
      </div>
      <h3 className="mt-3 font-semibold">{agent.name}</h3>
      <p className="mt-1 text-xs text-zinc-500">{agent.description}</p>
      {agent.currentTask && (
        <div className="mt-3 rounded-lg bg-zinc-800 px-3 py-2 text-xs text-zinc-300">
          {agent.currentTask}
        </div>
      )}
      <div className="mt-3 flex items-center justify-between text-xs text-zinc-600">
        <span>{agent.tasksCompleted} tasks completed</span>
        {!isActive && (
          <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] uppercase">
            {agent.tier}
          </span>
        )}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [agents, setAgents] = useState<Agent[]>(AGENTS);
  const [activities] = useState<Activity[]>(DEMO_ACTIVITIES);

  // Simulate agent activity for demo
  useEffect(() => {
    const interval = setInterval(() => {
      setAgents((prev) =>
        prev.map((agent) => {
          if (agent.tier !== "free") return agent;
          const statuses: AgentStatus[] = ["idle", "working", "completed"];
          const randomStatus =
            statuses[Math.floor(Math.random() * statuses.length)];
          return {
            ...agent,
            status: randomStatus,
            currentTask:
              randomStatus === "working"
                ? "Processing your request..."
                : undefined,
            tasksCompleted:
              randomStatus === "completed"
                ? agent.tasksCompleted + 1
                : agent.tasksCompleted,
          };
        })
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const activeAgents = agents.filter((a) => a.tier === "free");
  const lockedAgents = agents.filter((a) => a.tier !== "free");

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold">Atlas</h1>
            <span className="text-sm text-zinc-500">Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
              3 agents active
            </div>
            <Link
              href="/dashboard/wallets"
              className="rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              Wallets
            </Link>
            <div className="h-8 w-8 rounded-full bg-zinc-800" />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Stats Bar */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Active Agents", value: "3", sub: "of 10" },
            { label: "Tasks Today", value: "17", sub: "+5 from yesterday" },
            { label: "Streak", value: "12 days", sub: "Personal best" },
            { label: "Plan", value: "Free", sub: "Upgrade to Pro" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
            >
              <p className="text-xs text-zinc-500">{stat.label}</p>
              <p className="mt-1 text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-zinc-600">{stat.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Agents Grid */}
          <div className="lg:col-span-2">
            <h2 className="mb-4 text-lg font-semibold">Your Agents</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeAgents.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>

            {/* Locked Agents */}
            <h3 className="mb-4 mt-8 text-sm font-medium text-zinc-500">
              Unlock with Pro or Business
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {lockedAgents.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div>
            <h2 className="mb-4 text-lg font-semibold">Activity Feed</h2>
            <div className="space-y-3">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{activity.agentIcon}</span>
                    <span className="text-sm font-medium">
                      {activity.agentName}
                    </span>
                    <span className="ml-auto text-xs text-zinc-600">
                      {timeAgo(activity.timestamp)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-zinc-400">
                    {activity.action}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
