export type AgentType =
  | "fitness-coach"
  | "content-writer"
  | "finance-scout"
  | "lead-manager"
  | "data-analyst"
  | "research-agent"
  | "dev-agent"
  | "video-strategist"
  | "revenue-builder"
  | "super-agent";

export type AgentStatus = "idle" | "working" | "completed" | "error" | "offline";

export type PlanTier = "free" | "pro" | "business" | "enterprise";

export interface Agent {
  id: string;
  type: AgentType;
  name: string;
  description: string;
  icon: string;
  status: AgentStatus;
  currentTask?: string;
  tasksCompleted: number;
  tier: PlanTier;
}

export interface Activity {
  id: string;
  agentId: string;
  agentName: string;
  agentIcon: string;
  action: string;
  timestamp: Date;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  plan: PlanTier;
  telegramChatId?: string;
  onboardingAnswers?: OnboardingAnswers;
}

export interface OnboardingAnswers {
  goals: string[];
  focus: string[];
  schedule: string;
  experience: string;
  channels: string[];
}
