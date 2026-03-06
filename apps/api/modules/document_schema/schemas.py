from pydantic import BaseModel, ConfigDict
from typing import Optional

class DocumentRequirementBase(BaseModel):
    name: str
    document_code: str
    description: Optional[str] = None
    required: bool = True

class DocumentRequirementCreate(DocumentRequirementBase):
    pass

class DocumentRequirementUpdate(BaseModel):
    name: Optional[str] = None
    document_code: Optional[str] = None
    description: Optional[str] = None
    required: Optional[bool] = None

class DocumentRequirementResponse(DocumentRequirementBase):
    id: int

    model_config = ConfigDict(from_attributes=True)
