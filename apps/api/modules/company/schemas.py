from pydantic import BaseModel, ConfigDict
from uuid import UUID
from datetime import datetime
from typing import Optional

class CompanyBase(BaseModel):
    name: str
    pf_number: Optional[str] = None
    esic_number: Optional[str] = None
    pt_state: Optional[str] = None
    lwf_applicable: bool = False

class CompanyCreate(CompanyBase):
    pass

class CompanyUpdate(BaseModel):
    name: Optional[str] = None
    pf_number: Optional[str] = None
    esic_number: Optional[str] = None
    pt_state: Optional[str] = None
    lwf_applicable: Optional[bool] = None

class CompanyResponse(CompanyBase):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)
