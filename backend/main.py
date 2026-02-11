from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import API_PREFIX
from routers import agents, users, activities, waitlist, health

app = FastAPI(
    title="Atlas API",
    description="Backend API for Atlas - Your AI Workforce Platform",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, prefix=API_PREFIX, tags=["Health"])
app.include_router(agents.router, prefix=API_PREFIX, tags=["Agents"])
app.include_router(users.router, prefix=API_PREFIX, tags=["Users"])
app.include_router(activities.router, prefix=API_PREFIX, tags=["Activities"])
app.include_router(waitlist.router, prefix=API_PREFIX, tags=["Waitlist"])


@app.get("/")
async def root():
    return {"message": "Atlas API", "version": "1.0.0"}
