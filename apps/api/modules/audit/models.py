import uuid
import enum
from sqlalchemy import Column, String, Integer, ForeignKey, Enum, DateTime, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from config.database import Base

class AuditStatus(str, enum.Enum):
    CREATED = "CREATED"
    DOCUMENTS_PENDING = "DOCUMENTS_PENDING"
    READY_FOR_PROCESSING = "READY_FOR_PROCESSING"
    PROCESSING = "PROCESSING"
    COMPLETED = "COMPLETED"

class AuditDocumentStatus(str, enum.Enum):
    PENDING = "PENDING"
    UPLOADED = "UPLOADED"
    VERIFIED = "VERIFIED"

class AuditBatch(Base):
    __tablename__ = "audit_batches"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    company_id = Column(UUID(as_uuid=True), ForeignKey("companies.id"), nullable=False)
    audit_month = Column(Integer, nullable=False)
    audit_year = Column(Integer, nullable=False)
    status = Column(Enum(AuditStatus), default=AuditStatus.CREATED)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    company = relationship("Company")
    required_documents = relationship("AuditRequiredDocument", back_populates="audit_batch")

class AuditRequiredDocument(Base):
    __tablename__ = "audit_required_documents"

    id = Column(Integer, primary_key=True, autoincrement=True)
    audit_id = Column(UUID(as_uuid=True), ForeignKey("audit_batches.id"), nullable=False)
    document_requirement_id = Column(Integer, ForeignKey("document_requirements.id"), nullable=False)
    status = Column(Enum(AuditDocumentStatus), default=AuditDocumentStatus.PENDING)

    audit_batch = relationship("AuditBatch", back_populates="required_documents")
    requirement = relationship("DocumentRequirement")
