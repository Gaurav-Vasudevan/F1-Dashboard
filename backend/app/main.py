from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import engine, Base
from app.routers import races, drivers

# Creates cached_race_results table etc. on startup (dev convenience;
# use Alembic migrations if this grows into a real prod app).
Base.metadata.create_all(bind=engine)

app = FastAPI(title="F1 Dashboard API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(races.router)
app.include_router(drivers.router)


@app.get("/")
def health_check():
    return {"status": "ok", "service": "f1-dashboard-api"}
