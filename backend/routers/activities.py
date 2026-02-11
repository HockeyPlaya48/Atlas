from fastapi import APIRouter, HTTPException, Query
from typing import Optional

from config import supabase

router = APIRouter()


@router.get("/activities")
async def list_activities(
    agent_id: Optional[str] = Query(None, description="Filter activities by agent ID"),
    limit: int = Query(20, ge=1, le=100, description="Number of activities to return"),
):
    try:
        query = supabase.table("activities").select("*")

        if agent_id:
            query = query.eq("agent_id", agent_id)

        response = query.order("timestamp", desc=True).limit(limit).execute()
        return {"activities": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
