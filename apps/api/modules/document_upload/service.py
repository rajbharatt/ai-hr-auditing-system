from uuid import UUID
from fastapi import UploadFile
from .models import Document, DocumentType, UploadStatus
from .repository import DocumentRepository
from .storage import storage
from .validator import validate_file
from modules.audit.repository import AuditRepository

class DocumentUploadService:
    def __init__(self, repository: DocumentRepository, audit_repo: AuditRepository):
        self.repository = repository
        self.audit_repo = audit_repo

    def identify_document_type(self, filename: str) -> DocumentType:
        name = filename.lower()
        if "pf_ecr" in name:
            return DocumentType.PF_ECR
        if "pf_challan" in name:
            return DocumentType.PF_CHALLAN
        if "salary" in name or "payroll" in name:
            return DocumentType.SALARY_SHEET
        if "attendance" in name:
            return DocumentType.ATTENDANCE_REGISTER
        if "esic" in name:
            return DocumentType.ESIC_REPORT
        if "bank" in name and "proof" in name:
            return DocumentType.BANK_PAYMENT_PROOF
        return DocumentType.UNKNOWN

    async def upload_document(
        self, 
        audit_id: UUID, 
        document_requirement_id: int, 
        file: UploadFile
    ) -> Document:
        # 1. Validate
        validate_file(file)
        
        # 2. Get Audit to find Company ID for storage path
        audit = await self.audit_repo.get_by_id(audit_id)
        if not audit:
            raise Exception("Audit not found")
        
        # 3. Store file
        file_path = await storage.save_file(file, str(audit.company_id), str(audit_id))
        
        # 4. Identify type
        doc_type = self.identify_document_type(file.filename)
        
        # 5. Create record
        # Note: file_size is ideally populated from the stored file info
        doc = Document(
            audit_id=audit_id,
            document_requirement_id=document_requirement_id,
            file_name=file.filename,
            file_path=file_path,
            file_size=0, 
            mime_type=file.content_type or "application/octet-stream",
            document_type=doc_type,
            upload_status=UploadStatus.UPLOADED,
            processing_status=UploadStatus.QUEUED
        )
        
        return await self.repository.create(doc)

    async def get_audit_documents(self, audit_id: UUID):
        return await self.repository.get_by_audit_id(audit_id)
