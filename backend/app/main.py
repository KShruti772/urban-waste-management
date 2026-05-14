from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
import logging

from app.api import api_router
from app.core.config import settings
from app.db import engine
from app.models.base import Base
from app.models import bin, complaint, location, user, wallet  # noqa: F401
from sqlalchemy import inspect, text

LOG = logging.getLogger("uvicorn.error")


def create_app() -> FastAPI:
    app = FastAPI(title="Urban Waste Intelligence - Backend")

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.frontend_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.mount("/static", StaticFiles(directory="app/static"), name="static")

    @app.on_event("startup")
    def on_startup() -> None:
        Base.metadata.create_all(bind=engine)
        _ensure_runtime_columns()

    app.include_router(api_router, prefix="/api")
    LOG.info("CORS allow_origins=%s", settings.frontend_origins)
    return app


def _ensure_runtime_columns() -> None:
    inspector = inspect(engine)
    table_names = inspector.get_table_names()
    if "complaints" not in table_names:
        existing = set()
    else:
        existing = {column["name"] for column in inspector.get_columns("complaints")}
    statements = []
    complaint_columns = {
        "title": "VARCHAR(255)",
        "location": "VARCHAR(255)",
        "deadline": "DATETIME",
        "accepted_at": "DATETIME",
        "in_progress_at": "DATETIME",
        "completed_at": "DATETIME",
        "escalated_at": "DATETIME",
        "qr_verified_at": "DATETIME",
    }
    for name, column_type in complaint_columns.items():
        if "complaints" in table_names and name not in existing:
            statements.append(f"ALTER TABLE complaints ADD COLUMN {name} {column_type}")

    if "users" in table_names:
        user_existing = {column["name"] for column in inspector.get_columns("users")}
        if "wallet_balance" not in user_existing:
            statements.append("ALTER TABLE users ADD COLUMN wallet_balance INTEGER DEFAULT 0")

    with engine.begin() as conn:
        for statement in statements:
            conn.execute(text(statement))
        if "complaints" in table_names:
            conn.execute(text("UPDATE complaints SET status='pending' WHERE status IS NULL OR status='new'"))
            conn.execute(text("UPDATE complaints SET status='assigned' WHERE status='verified' OR status='accepted'"))
            conn.execute(text("UPDATE complaints SET status='completed' WHERE status='resolved'"))
        if "users" in table_names:
            conn.execute(text("UPDATE users SET wallet_balance=salary_bonus WHERE wallet_balance IS NULL"))


app = create_app()
