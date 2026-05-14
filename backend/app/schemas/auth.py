from pydantic import BaseModel, Field
from typing import Optional
from enum import Enum

try:
    from pydantic import ConfigDict
except ImportError:
    ConfigDict = None


if ConfigDict:
    class ORMBaseModel(BaseModel):
        model_config = ConfigDict(from_attributes=True, populate_by_name=True)
else:
    class ORMBaseModel(BaseModel):
        class Config:
            orm_mode = True
            allow_population_by_field_name = True

class RoleEnum(str, Enum):
    citizen = "citizen"
    worker = "worker"
    supervisor = "supervisor"
    admin = "admin"


class UserCreate(BaseModel):
    email: str
    password: str
    name: Optional[str] = None
    phone: Optional[str] = None
    role: Optional[RoleEnum] = RoleEnum.citizen
    worker_id: Optional[str] = None
    assigned_zone: Optional[str] = None
    compliance_score: Optional[int] = 0
    total_collections: Optional[int] = 0
    salary_bonus: Optional[int] = 0
    wallet_balance: Optional[int] = 0


class UserRead(ORMBaseModel):
    id: int
    email: str
    name: Optional[str] = None
    phone: Optional[str] = None
    role: RoleEnum
    worker_id: Optional[str] = Field(None, alias="workerId")
    assigned_zone: Optional[str] = Field(None, alias="assignedZone")
    compliance_score: Optional[int] = Field(0, alias="complianceScore")
    total_collections: Optional[int] = Field(0, alias="totalCollections")
    salary_bonus: Optional[int] = Field(0, alias="salaryBonus")
    wallet_balance: Optional[int] = Field(0, alias="walletBalance")
    is_active: bool

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    refresh_token: Optional[str]

class TokenPayload(BaseModel):
    sub: Optional[int]
    exp: Optional[int]

class LoginForm(BaseModel):
    username: str
    password: str
