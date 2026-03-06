from typing import Optional
from uuid import UUID
from datetime import datetime
from pydantic import BaseModel
from .models import DocumentType, UploadStatus

class DocumentBase(BaseModel):
    audit_id: UUID
    document_requirement_id: int
    document_type: DocumentType = DocumentType.UNKNOWN

class DocumentCreate(DocumentBase):
    pass

class DocumentResponse(DocumentBase):
    id: UUID
    file_name: str
    file_path: str
    file_size: int
    mime_type: str
    upload_status: UploadStatus
    processing_status: UploadStatus
    uploaded_at: datetime
    processed_at: Optional[datetime] = None

    class Config:
        from_attributes = True
