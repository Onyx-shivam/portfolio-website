from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import get_settings
from .database import Base, SessionLocal, engine
from .routers import contact, health, projects, resume
from .seed import seed_projects


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        seed_projects(db)
    yield


settings = get_settings()
app = FastAPI(title="Portfolio API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.origins,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

for r in (health.router, projects.router, contact.router, resume.router):
    app.include_router(r)


@app.get("/")
def root() -> dict:
    return {"name": "Portfolio API", "docs": "/docs"}
