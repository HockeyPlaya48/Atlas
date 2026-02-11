from fastapi import APIRouter, HTTPException

from config import supabase
from models import UserUpdate, OnboardingAnswers

router = APIRouter()


@router.get("/users/{user_id}")
async def get_user(user_id: str):
    try:
        response = supabase.table("users").select("*").eq("id", user_id).single().execute()
        return {"user": response.data}
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"User not found: {str(e)}")


@router.put("/users/{user_id}")
async def update_user(user_id: str, user_update: UserUpdate):
    try:
        update_data = user_update.model_dump(exclude_none=True)

        if not update_data:
            raise HTTPException(status_code=400, detail="No fields to update")

        response = (
            supabase.table("users")
            .update(update_data)
            .eq("id", user_id)
            .execute()
        )

        if not response.data:
            raise HTTPException(status_code=404, detail="User not found")

        return {"message": "User updated", "user": response.data[0]}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/users/{user_id}/onboarding")
async def save_onboarding(user_id: str, answers: OnboardingAnswers):
    try:
        data = {
            "user_id": user_id,
            "goals": answers.goals,
            "focus": answers.focus,
            "schedule": answers.schedule,
            "experience": answers.experience,
            "channels": answers.channels,
        }

        response = supabase.table("onboarding_answers").upsert(data).execute()
        return {"message": "Onboarding answers saved", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
