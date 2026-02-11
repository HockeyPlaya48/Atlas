import { Agent, PlanTier } from "@/types";

export const AGENTS: Agent[] = [
  // Starter agents (Free tier)
  {
    id: "fitness-coach",
    type: "fitness-coach",
    name: "Fitness Coach",
    description: "Workouts, nutrition, meal plans, and accountability",
    icon: "💪",
    status: "idle",
    tasksCompleted: 0,
    tier: "free",
  },
  {
    id: "content-writer",
    type: "content-writer",
    name: "Content Writer",
    description: "Social posts, articles, emails, and marketing copy",
    icon: "✍️",
    status: "idle",
    tasksCompleted: 0,
    tier: "free",
  },
  {
    id: "finance-scout",
    type: "finance-scout",
    name: "Finance Scout",
    description: "Budget tracking, subscription audits, and savings tips",
    icon: "📊",
    status: "idle",
    tasksCompleted: 0,
    tier: "free",
  },
  // Pro agents
  {
    id: "lead-manager",
    type: "lead-manager",
    name: "Lead Manager",
    description: "CRM, outreach, follow-ups, and sales pipeline",
    icon: "🎯",
    status: "offline",
    tasksCompleted: 0,
    tier: "pro",
  },
  {
    id: "data-analyst",
    type: "data-analyst",
    name: "Data Analyst",
    description: "Reports, dashboards, trend analysis, and metrics",
    icon: "📈",
    status: "offline",
    tasksCompleted: 0,
    tier: "pro",
  },
  {
    id: "research-agent",
    type: "research-agent",
    name: "Research Agent",
    description: "Deep dives, market research, and topic summaries",
    icon: "🔍",
    status: "offline",
    tasksCompleted: 0,
    tier: "pro",
  },
  {
    id: "video-strategist",
    type: "video-strategist",
    name: "Video Strategist",
    description: "YouTube scripts, thumbnails, and content strategy",
    icon: "🎬",
    status: "offline",
    tasksCompleted: 0,
    tier: "pro",
  },
  // Business agents
  {
    id: "dev-agent",
    type: "dev-agent",
    name: "Dev Agent",
    description: "Code generation, bug fixes, and deployments",
    icon: "⚡",
    status: "offline",
    tasksCompleted: 0,
    tier: "business",
  },
  {
    id: "revenue-builder",
    type: "revenue-builder",
    name: "Revenue Builder",
    description: "Opportunity finding, MVP planning, and launch strategy",
    icon: "🚀",
    status: "offline",
    tasksCompleted: 0,
    tier: "business",
  },
  {
    id: "super-agent",
    type: "super-agent",
    name: "Super Agent",
    description: "Cross-agent intelligence and company-wide briefings",
    icon: "🧠",
    status: "offline",
    tasksCompleted: 0,
    tier: "business",
  },
];

export function getAgentsForTier(tier: PlanTier): Agent[] {
  const tierOrder: PlanTier[] = ["free", "pro", "business", "enterprise"];
  const tierIndex = tierOrder.indexOf(tier);
  return AGENTS.filter((agent) => tierOrder.indexOf(agent.tier) <= tierIndex);
}

export function getAgentById(id: string): Agent | undefined {
  return AGENTS.find((agent) => agent.id === id);
}
