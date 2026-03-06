import uuid
import enum
from sqlalchemy import Column, String, Integer, DateTime, ForeignKey, Enum, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from config.database import Base

class DocumentType(str, enum.Enum):
    ATTENDANCE_REGISTER = "ATTENDANCE_REGISTER"
    SALARY_SHEET = "SALARY_SHEET"
    PF_ECR = "PF_ECR"
    PF_CHALLAN = "PF_CHALLAN"
    ESIC_REPORT = "ESIC_REPORT"
    BANK_PAYMENT_PROOF = "BANK_PAYMENT_PROOF"
    UNKNOWN = "UNKNOWN"

class UploadStatus(str, enum.Enum):
    UPLOADED = "UPLOADED"
    QUEUED = "QUEUED"
    PROCESSING = "PROCESSING"
    PROCESSED = "PROCESSED"
    FAILED = "FAILED"

class Document(Base):
    __tablename__ = "documents"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    audit_id = Column(UUID(as_uuid=True), ForeignKey("audit_batches.id"), nullable=False)
    document_requirement_id = Column(Integer, ForeignKey("document_requirements.id"), nullable=False)
    
    file_name = Column(String(255), nullable=False)
    file_path = Column(String(500), nullable=False)
    file_size = Column(Integer, nullable=False)
    mime_type = Column(String(100), nullable=False)
    
    document_type = Column(Enum(DocumentType), default=DocumentType.UNKNOWN)
    upload_status = Column(Enum(UploadStatus), default=UploadStatus.UPLOADED)
    processing_status = Column(Enum(UploadStatus), default=UploadStatus.UPLOADED)
    
    uploaded_at = Column(DateTime(timezone=True), server_default=func.now())
    processed_at = Column(DateTime(timezone=True), nullable=True)

    audit_batch = relationship("AuditBatch")
    document_requirement = relationship("DocumentRequirement")
