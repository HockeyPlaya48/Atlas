"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { getAgentById } from "@/lib/agents";

export default function AgentDetail() {
  const params = useParams();
  const agent = getAgentById(params.agent as string);

  if (!agent) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-zinc-500">Agent not found.</p>
      </div>
    );
  }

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
          <span className="text-sm font-medium">{agent.name}</span>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-8">
        {/* Agent Header */}
        <div className="flex items-start gap-4">
          <span className="text-5xl">{agent.icon}</span>
          <div>
            <h1 className="text-2xl font-bold">{agent.name}</h1>
            <p className="mt-1 text-zinc-400">{agent.description}</p>
            <div className="mt-3 flex gap-3">
              <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                Active
              </span>
              <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-400">
                {agent.tasksCompleted} tasks
              </span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <button className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-left hover:border-zinc-600 transition-colors">
            <p className="font-medium">Run Now</p>
            <p className="mt-1 text-xs text-zinc-500">
              Trigger agent immediately
            </p>
          </button>
          <button className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-left hover:border-zinc-600 transition-colors">
            <p className="font-medium">Configure</p>
            <p className="mt-1 text-xs text-zinc-500">
              Adjust preferences & schedule
            </p>
          </button>
          <button className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-left hover:border-zinc-600 transition-colors">
            <p className="font-medium">Pause Agent</p>
            <p className="mt-1 text-xs text-zinc-500">
              Temporarily stop this agent
            </p>
          </button>
        </div>

        {/* Recent Tasks */}
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Recent Tasks</h2>
          <div className="space-y-3">
            {[
              {
                task: "Generated daily workout plan",
                status: "completed",
                time: "2h ago",
              },
              {
                task: "Calculated macro targets for cutting phase",
                status: "completed",
                time: "5h ago",
              },
              {
                task: "Created weekly meal prep shopping list",
                status: "completed",
                time: "1d ago",
              },
              {
                task: "Logged workout: Push day (45 min)",
                status: "completed",
                time: "1d ago",
              },
              {
                task: "Updated progress tracking — down 2 lbs this week",
                status: "completed",
                time: "2d ago",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-sm">{item.task}</span>
                </div>
                <span className="text-xs text-zinc-600">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Performance</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
              <p className="text-xs text-zinc-500">Tasks This Week</p>
              <p className="mt-1 text-2xl font-bold">23</p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
              <p className="text-xs text-zinc-500">Avg Completion</p>
              <p className="mt-1 text-2xl font-bold">1.2 min</p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
              <p className="text-xs text-zinc-500">Success Rate</p>
              <p className="mt-1 text-2xl font-bold">98%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
