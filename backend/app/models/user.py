from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.sql import func
from enum import Enum
from app.models.base import Base

class RoleEnum(str, Enum):
    citizen = "citizen"
    worker = "worker"
    supervisor = "supervisor"
    admin = "admin"

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    name = Column(String(255), nullable=True)
    phone = Column(String(50), nullable=True)
    worker_id = Column(String(100), nullable=True)
    assigned_zone = Column(String(100), nullable=True)
    compliance_score = Column(Integer, default=0)
    total_collections = Column(Integer, default=0)
    salary_bonus = Column(Integer, default=0)
    wallet_balance = Column(Integer, default=0)
    hashed_password = Column(String(512), nullable=False)
    role = Column(String(50), default=RoleEnum.citizen.value)
    is_active = Column(Boolean, default=True)
    refresh_token = Column(String(512), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    @property
    def walletBalance(self):
        return self.wallet_balance
