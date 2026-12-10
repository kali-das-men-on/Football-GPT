# Deploying Football GPT from GitHub

## Option 1: Render (Recommended - Free Tier Available)

### Backend (Web Service)
1. Push repo to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com) → New → Web Service
3. Connect your GitHub repo
4. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Add Environment Variables:
   ```
   DATABASE_URL=<from Render PostgreSQL>
   SECRET_KEY=<generate 32+ char random string>
   GEMINI_API_KEY=<your-gemini-key>
   CORS_ORIGINS=https://your-frontend.onrender.com
   ```
6. Create a **PostgreSQL Database** in Render first, then use its internal URL for `DATABASE_URL`
7. Deploy → Get backend URL (e.g., `https://football-gpt-api.onrender.com`)

### Frontend (Static Site)
1. New → Static Site
2. Connect same repo
3. Settings:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm ci && npm run build`
   - **Publish Directory**: `dist`
4. Add Environment Variable:
   ```
   VITE_API_BASE=https://football-gpt-api.onrender.com
   ```
5. Deploy → Get frontend URL

---

## Option 2: Railway

```bash
# Install CLI
npm i -g @railway/cli

# Login & init
railway login
railway init

# Add services
railway add --service backend --dockerfile backend/Dockerfile
railway add --service frontend --dockerfile frontend/Dockerfile
railway add --service db --image postgres:16

# Set variables
railway variables set SECRET_KEY=xxx GEMINI_API_KEY=xxx DATABASE_URL=xxx --service backend
railway variables set VITE_API_BASE=https://backend-url.railway.app --service frontend

# Deploy
railway up
```

---

## Option 3: Fly.io

```bash
# Install flyctl
curl -L https://fly.io/install.sh | sh

# Backend
cd backend
fly launch --name football-gpt-api --dockerfile Dockerfile
fly secrets set SECRET_KEY=xxx GEMINI_API_KEY=xxx DATABASE_URL=xxx
fly deploy

# Frontend
cd ../frontend
fly launch --name football-gpt-web --dockerfile Dockerfile
fly secrets set VITE_API_BASE=https://football-gpt-api.fly.dev
fly deploy
```

---

## Option 4: Vercel (Frontend) + Render/Railway (Backend)

### Frontend on Vercel
1. Import repo in Vercel
2. Root Directory: `frontend`
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Add `VITE_API_BASE` env var
6. Deploy

### Backend on Render/Railway (as above)

---

## Required Environment Variables for Production

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `SECRET_KEY` | 32+ char random string | Yes |
| `GEMINI_API_KEY` | Google AI Studio key | Yes |
| `CORS_ORIGINS` | Your frontend URL(s) | Yes |
| `OPENROUTER_API_KEY` | Fallback LLM (optional) | No |
| `OPENAI_API_KEY` | Fallback LLM (optional) | No |

---

## Database Migration in Production

```bash
# Run migrations after deploy
alembic upgrade head

# Or add to start command:
# uvicorn app.main:app --host 0.0.0.0 --port $PORT && alembic upgrade head
```

---

## Generate SECRET_KEY

```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

---

## Post-Deploy Checklist

- [ ] Backend health check: `GET https://your-api.com/health`
- [ ] API docs: `https://your-api.com/docs`
- [ ] Frontend loads without console errors
- [ ] Sign up → Login → Create analysis works
- [ ] History page shows your analyses
- [ ] CORS works (no browser errors)
- [ ] Rate limiting not too aggressive for demo