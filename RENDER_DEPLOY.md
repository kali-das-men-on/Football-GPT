# Football-GPT Render Deployment Guide

## Quick Deploy (Infrastructure as Code)

This project includes `render.yaml` for one-click deployment.

### 1. Push to GitHub
```bash
cd "C:\Desktop\kalidas\UMASS Amherst\My projects\Football-GPT"
git init
git add .
git commit -m "Initial commit for Render deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/football-gpt.git
git push -u origin main
```

### 2. Deploy via Render Dashboard
1. Go to https://dashboard.render.com
2. Click **"New +"** → **"Blueprint"**
3. Connect your GitHub repository
4. Render detects `render.yaml` and shows:
   - **football-gpt-db** (PostgreSQL, Free)
   - **football-gpt-api** (Web Service, Free)
   - **football-gpt-frontend** (Static Site, Free)
5. Click **"Apply"**

### 3. Add Required Environment Variables
After deployment, go to each service → **Environment** and add:

**football-gpt-api (required):**
| Variable | Value | Source |
|----------|-------|--------|
| `NVIDIA_API_KEY` | `nvapi-...` | Your NVIDIA API key |
| `OPENROUTER_API_KEY` | `sk-or-v1-...` | Your OpenRouter key |
| `OPENAI_API_KEY` | `sk-...` | Your OpenAI key (optional) |

**football-gpt-frontend:**
| Variable | Value | Source |
|----------|-------|--------|
| `VITE_API_BASE` | Auto-linked to API service | Render handles this |

---

## Architecture

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Frontend      │────▶│   Backend API   │────▶│   PostgreSQL    │
│   (Static Site) │     │   (Web Service) │     │   (Database)    │
│   React + Vite  │     │   FastAPI       │     │   Free tier     │
│   /dist         │     │   uvicorn       │     │                 │
└─────────────────┘     └─────────────────┘     └─────────────────┘
                               │
                               ▼
                         ┌─────────────────┐
                         │   LLM Providers │
                         │  NVIDIA Nemotron 3 Ultra 550B │
                         │  OpenRouter     │
                         │  OpenAI         │
                         └─────────────────┘
```

---

## Service Details

### football-gpt-api (Backend)
- **Runtime**: Python 3.11+
- **Entry Point**: `backend/app/main:app`
- **Port**: `$PORT` (Render injects)
- **Health Check**: `GET /health`
- **Database**: Auto-connected via `DATABASE_URL`
- **CORS**: Set to `*` for development (restrict in production)

### football-gpt-frontend (Frontend)
- **Build**: `npm ci && npm run build` in `frontend/`
- **Output**: `frontend/dist/`
- **SPA Routing**: Rewrite `/*` → `/index.html`
- **API Base**: Auto-injected via `VITE_API_BASE`

### football-gpt-db (PostgreSQL)
- **Version**: 16
- **Plan**: Free (90MB, 20 connections)
- **Connection**: Internal hostname only
- **Migrations**: Run automatically on API startup (`lifespan`)

---

## Environment Variables Reference

### Backend (football-gpt-api)
| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `DATABASE_URL` | Yes | Auto | PostgreSQL connection string |
| `SECRET_KEY` | Yes | Auto-generated | JWT signing key |
| `PRIMARY_LLM` | No | `nvidia` | `nvidia`, `openrouter`, `openai`, `ollama` |
| `SECONDARY_LLM` | No | `openrouter` | Fallback provider |
| `NVIDIA_API_KEY` | Yes* | - | For NVIDIA Nemotron 3 Ultra |
| `NVIDIA_MODEL` | No | `nvidia/nemotron-3-ultra-550b` | NVIDIA model name |
| `OPENROUTER_API_KEY` | No | - | For OpenRouter (fallback) |
| `OPENAI_API_KEY` | No | - | For OpenAI (optional) |
| `OLLAMA_BASE_URL` | No | - | For local Ollama (not on Render) |
| `CORS_ORIGINS` | No | `*` | Comma-separated origins |
| `RATE_LIMIT_REQUESTS` | No | `20` | Requests per window |
| `RATE_LIMIT_WINDOW_SECONDS` | No | `60` | Rate limit window |

*At least one LLM provider key is required.

### Frontend (football-gpt-frontend)
| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_BASE` | Yes | Backend URL (e.g., `https://football-gpt-api.onrender.com`) |

---

## Local Development

```bash
# Backend
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your keys
uvicorn app.main:app --reload

# Frontend (separate terminal)
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend: http://localhost:5173
Backend: http://localhost:8000
API Docs: http://localhost:8000/docs

---

## Post-Deployment

### 1. Run Database Migrations
Migrations run automatically on startup via `lifespan` in `app/main.py`.

### 2. Verify Deployment
- API Health: `https://football-gpt-api.onrender.com/health`
- API Docs: `https://football-gpt-api.onrender.com/docs`
- Frontend: `https://football-gpt-frontend.onrender.com`

### 3. Custom Domains (Optional)
In Render Dashboard → Service → Settings → Custom Domains:
- Add `api.yourdomain.com` → football-gpt-api
- Add `app.yourdomain.com` → football-gpt-frontend

### 4. Restrict CORS (Production)
Update `football-gpt-api` env var:
```
CORS_ORIGINS=https://app.yourdomain.com,https://yourdomain.com
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Build fails | Check build logs; ensure `requirements.txt` has all deps |
| DB connection error | Verify `DATABASE_URL` format; check DB service is running |
| LLM errors | Add at least one API key; check provider status |
| CORS errors | Set `CORS_ORIGINS` to your frontend URL |
| Static files 404 | Ensure `staticPublishPath: frontend/dist` and build outputs there |
| SPA routing broken | Verify rewrite rule `/*` → `/index.html` |

---

## Free Tier Limits

| Resource | Limit |
|----------|-------|
| Web Services | 750 hrs/month (sleeps after 15 min inactivity) |
| Static Sites | Unlimited |
| PostgreSQL | 90 MB, 20 connections |
| Bandwidth | 100 GB/month |

**Note**: Free services spin down after inactivity. First request after sleep takes ~30s to wake up.

---

## Upgrading

For production, consider:
- **Starter plans**: No spin-down, more resources
- **Managed Redis**: For caching/sessions
- **Custom domains + SSL**: Included in paid plans
- **Health checks**: More frequent monitoring

---

## Manual Deployment (Alternative)

If not using `render.yaml`:

1. **Create PostgreSQL**: Dashboard → New → PostgreSQL
2. **Create Web Service**: New → Web Service
   - Build: `pip install -r backend/requirements.txt`
   - Start: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - Working Dir: `backend`
   - Add env vars from table above
3. **Create Static Site**: New → Static Site
   - Build: `cd frontend && npm ci && npm run build`
   - Publish: `frontend/dist`
   - Add rewrite rule
   - Set `VITE_API_BASE` to backend URL