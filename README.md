# Football GPT

A full-stack AI-powered football player comparison platform with multi-user authentication, real-time analysis, and motion-driven UI.

## Features

- **AI Analysis**: Compare up to 8 football players using Gemini AI with live stats from TheSportsDB
- **Multi-User Authentication**: Secure JWT-based auth with signup, login, and profile management
- **Analysis History**: Personal history of all your player comparisons
- **Motion-Driven UI**: Beautiful animations powered by Framer Motion
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Production Ready**: Docker support, database migrations, rate limiting

## Tech Stack

### Backend
- **FastAPI** - Modern, fast web framework
- **SQLAlchemy 2.0** - Async ORM with PostgreSQL/SQLite support
- **Alembic** - Database migrations
- **LangChain** - LLM agent orchestration
- **Google Gemini** - Primary AI model
- **Pydantic** - Data validation
- **JWT** - Stateless authentication
- **Passlib** - Password hashing

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Framer Motion** - Animations
- **Zustand** - State management
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

## Quick Start

### Prerequisites
- Python 3.12+
- Node.js 20+
- PostgreSQL (optional, SQLite works for development)
- Google Gemini API key

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your API keys
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Visit `http://localhost:5173` for the frontend and `http://localhost:8000/docs` for the API docs.

## Environment Variables

### Backend (.env)

```env
# Database
DATABASE_URL=sqlite:///./football_gpt.db  # or postgresql://user:pass@localhost/db

# Security
SECRET_KEY=your-super-secret-key-min-32-chars
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080

# LLM Providers
GEMINI_API_KEY=your-gemini-key
OPENROUTER_API_KEY=your-openrouter-key
OPENAI_API_KEY=your-openai-key
OLLAMA_BASE_URL=http://localhost:11434

# Rate Limiting
RATE_LIMIT_REQUESTS=20
RATE_LIMIT_WINDOW_SECONDS=60

# CORS
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

### Frontend (.env)

```env
VITE_API_BASE=http://localhost:8000
```

## Docker Deployment

```bash
# Development
docker-compose up -d

# Production (with PostgreSQL)
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `PATCH /api/auth/me` - Update profile

### Analysis
- `POST /api/analysis/analyze` - Analyze players
- `GET /api/analysis/history` - Get user's analysis history (paginated)
- `GET /api/analysis/history/{id}` - Get specific analysis
- `DELETE /api/analysis/history/{id}` - Delete analysis

### Health
- `GET /health` - Health check

## Project Structure

```
football-gpt/
├── backend/
│   ├── app/
│   │   ├── api/           # API routes
│   │   ├── core/          # Config, security
│   │   ├── db/            # Database setup
│   │   ├── models/        # SQLAlchemy models
│   │   ├── schemas/       # Pydantic schemas
│   │   ├── services/      # Business logic
│   │   ├── repositories/  # Data access
│   │   ├── agent/         # LangChain agent
│   │   └── utils/         # Utilities
│   ├── migrations/        # Alembic migrations
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom hooks
│   │   ├── context/       # React context
│   │   ├── utils/         # Utilities
│   │   └── styles/        # Global styles
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── docker-compose.yml
└── README.md
```

## License

MIT