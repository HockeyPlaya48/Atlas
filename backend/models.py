from pydantic import BaseModel
from typing import Optional
from enum import Enum


class AgentType(str, Enum):
    fitness_coach = "fitness-coach"
    content_writer = "content-writer"
    finance_scout = "finance-scout"
    lead_manager = "lead-manager"
    data_analyst = "data-analyst"
    research_agent = "research-agent"
    dev_agent = "dev-agent"
    video_strategist = "video-strategist"
    revenue_builder = "revenue-builder"
    super_agent = "super-agent"


class AgentStatus(str, Enum):
    idle = "idle"
    working = "working"
    completed = "completed"
    error = "error"
    offline = "offline"


class PlanTier(str, Enum):
    free = "free"
    pro = "pro"
    business = "business"
    enterprise = "enterprise"


class Agent(BaseModel):
    id: str
    type: AgentType
    name: str
    description: str
    icon: str
    status: AgentStatus
    current_task: Optional[str] = None
    tasks_completed: int = 0
    tier: PlanTier


class Activity(BaseModel):
    id: str
    agent_id: str
    agent_name: str
    agent_icon: str
    action: str
    timestamp: str


class OnboardingAnswers(BaseModel):
    goals: list[str]
    focus: list[str]
    schedule: str
    experience: str
    channels: list[str]


class UserProfile(BaseModel):
    id: str
    name: str
    email: str
    plan: PlanTier = PlanTier.free
    telegram_chat_id: Optional[str] = None


class UserUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None


class WaitlistEntry(BaseModel):
    email: str
