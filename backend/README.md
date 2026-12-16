# Backend (FastAPI + PostgreSQL)

## 1. Create the database (once)
Install PostgreSQL, then in pgAdmin or psql run:

    CREATE DATABASE portfolio_db;

Put your password in `backend/.env` (DATABASE_URL).

## 2. Run locally (Windows, from the backend folder)

    python -m venv .venv
    .venv\Scripts\activate
    pip install -r requirements.txt
    uvicorn app.main:app --reload

API docs: http://localhost:8000/docs
Tables are created and the 5 projects are seeded automatically on first start.

## Endpoints
- GET  /api/health
- GET  /api/projects
- POST /api/contact
- GET  /api/resume  (works after you put resume.pdf in backend/static/)
