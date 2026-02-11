# Atlas API Backend

FastAPI backend for Atlas - Your AI Workforce Platform.

## Setup

### 1. Create virtual environment

```bash
cd backend
python -m venv venv
source venv/bin/activate  # macOS/Linux
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase project URL and anon key.

### 4. Run locally

```bash
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`. Interactive docs at `http://localhost:8000/docs`.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Root - returns API info |
| GET | `/api/health` | Health check |
| GET | `/api/agents` | List agents (optional `?tier=` filter) |
| GET | `/api/agents/{agent_id}` | Get single agent |
| POST | `/api/agents/{agent_id}/run` | Start agent |
| POST | `/api/agents/{agent_id}/pause` | Pause agent |
| POST | `/api/agents/{agent_id}/configure` | Configure agent (placeholder) |
| GET | `/api/users/{user_id}` | Get user profile |
| PUT | `/api/users/{user_id}` | Update user profile |
| POST | `/api/users/{user_id}/onboarding` | Save onboarding answers |
| GET | `/api/activities` | List activities (optional `?agent_id=` and `?limit=`) |
| POST | `/api/waitlist` | Join waitlist |

## Supabase Table Schemas

Run these SQL statements in the Supabase SQL editor to create the required tables.

```sql
-- Agents table
CREATE TABLE agents (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'idle',
    current_task TEXT,
    tasks_completed INTEGER NOT NULL DEFAULT 0,
    tier TEXT NOT NULL DEFAULT 'free',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Users table
CREATE TABLE users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    plan TEXT NOT NULL DEFAULT 'free',
    telegram_chat_id TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Activities table
CREATE TABLE activities (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    agent_id TEXT NOT NULL REFERENCES agents(id),
    agent_name TEXT NOT NULL,
    agent_icon TEXT NOT NULL,
    action TEXT NOT NULL,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Onboarding answers table
CREATE TABLE onboarding_answers (
    user_id TEXT PRIMARY KEY REFERENCES users(id),
    goals TEXT[] NOT NULL DEFAULT '{}',
    focus TEXT[] NOT NULL DEFAULT '{}',
    schedule TEXT NOT NULL DEFAULT '',
    experience TEXT NOT NULL DEFAULT '',
    channels TEXT[] NOT NULL DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Waitlist table
CREATE TABLE waitlist (
    id BIGSERIAL PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_activities_agent_id ON activities(agent_id);
CREATE INDEX idx_activities_timestamp ON activities(timestamp DESC);
CREATE INDEX idx_agents_tier ON agents(tier);
```

## Deployment

This backend is designed to deploy on Railway or similar platforms. Set the `SUPABASE_URL` and `SUPABASE_KEY` environment variables in your deployment environment.

Start command for production:

```bash
uvicorn main:app --host 0.0.0.0 --port $PORT
```
