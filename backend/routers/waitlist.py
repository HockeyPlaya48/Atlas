from fastapi import APIRouter, HTTPException

from config import supabase
from models import WaitlistEntry

router = APIRouter()


@router.post("/waitlist")
async def join_waitlist(entry: WaitlistEntry):
    try:
        response = (
            supabase.table("waitlist")
            .insert({"email": entry.email})
            .execute()
        )
        return {"message": "Successfully joined the waitlist", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
