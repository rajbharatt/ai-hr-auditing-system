from pydantic import BaseModel, ConfigDict
from uuid import UUID
from datetime import datetime
from typing import List, Optional
from modules.audit.models import AuditStatus, AuditDocumentStatus

class AuditRequiredDocumentBase(BaseModel):
    document_requirement_id: int
    status: AuditDocumentStatus

class AuditRequiredDocumentResponse(AuditRequiredDocumentBase):
    id: int
    model_config = ConfigDict(from_attributes=True)

class AuditBatchBase(BaseModel):
    company_id: UUID
    audit_month: int
    audit_year: int
    status: AuditStatus = AuditStatus.CREATED

class AuditBatchCreate(AuditBatchBase):
    pass

class AuditBatchUpdate(BaseModel):
    status: Optional[AuditStatus] = None

class AuditBatchResponse(AuditBatchBase):
    id: UUID
    created_at: datetime
    required_documents: List[AuditRequiredDocumentResponse] = []

    model_config = ConfigDict(from_attributes=True)
