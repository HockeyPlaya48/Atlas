from fastapi import APIRouter, HTTPException, Query
from typing import Optional

from config import supabase
from models import Agent, PlanTier

router = APIRouter()

# Tier hierarchy: each tier includes all tiers below it
TIER_HIERARCHY = {
    PlanTier.free: [PlanTier.free],
    PlanTier.pro: [PlanTier.free, PlanTier.pro],
    PlanTier.business: [PlanTier.free, PlanTier.pro, PlanTier.business],
    PlanTier.enterprise: [PlanTier.free, PlanTier.pro, PlanTier.business, PlanTier.enterprise],
}


@router.get("/agents")
async def list_agents(tier: Optional[PlanTier] = Query(None, description="Filter agents by plan tier (includes lower tiers)")):
    try:
        query = supabase.table("agents").select("*")

        if tier:
            allowed_tiers = [t.value for t in TIER_HIERARCHY[tier]]
            query = query.in_("tier", allowed_tiers)

        response = query.execute()
        return {"agents": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/agents/{agent_id}")
async def get_agent(agent_id: str):
    try:
        response = supabase.table("agents").select("*").eq("id", agent_id).single().execute()
        return {"agent": response.data}
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Agent not found: {str(e)}")


@router.post("/agents/{agent_id}/run")
async def run_agent(agent_id: str):
    try:
        response = (
            supabase.table("agents")
            .update({"status": "working"})
            .eq("id", agent_id)
            .execute()
        )

        if not response.data:
            raise HTTPException(status_code=404, detail="Agent not found")

        return {"message": "Agent started", "agent": response.data[0]}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/agents/{agent_id}/pause")
async def pause_agent(agent_id: str):
    try:
        response = (
            supabase.table("agents")
            .update({"status": "idle"})
            .eq("id", agent_id)
            .execute()
        )

        if not response.data:
            raise HTTPException(status_code=404, detail="Agent not found")

        return {"message": "Agent paused", "agent": response.data[0]}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/agents/{agent_id}/configure")
async def configure_agent(agent_id: str):
    return {"message": "Agent configuration saved", "agent_id": agent_id}
