from typing import List, Optional
from uuid import UUID
from modules.audit.repository import AuditRepository
from modules.audit.schemas import AuditBatchCreate
from modules.audit.models import AuditBatch, AuditRequiredDocument, AuditDocumentStatus
from modules.document_schema.repository import DocumentRequirementRepository

class AuditService:
    def __init__(self, repository: AuditRepository, doc_repo: DocumentRequirementRepository):
        self.repository = repository
        self.doc_repo = doc_repo

    async def create_audit(self, data: AuditBatchCreate) -> AuditBatch:
        # 1. Create the Audit Batch
        batch = await self.repository.create_batch(data)

        # 2. Fetch all required document schemas
        schemas = await self.doc_repo.get_all()
        
        # 3. Auto-attach required documents
        required_docs = []
        for schema in schemas:
            if schema.required:
                doc = AuditRequiredDocument(
                    audit_id=batch.id,
                    document_requirement_id=schema.id,
                    status=AuditDocumentStatus.PENDING
                )
                required_docs.append(doc)
        
        if required_docs:
            await self.repository.add_required_documents(required_docs)
        
        # 4. Return the complete batch
        return await self.repository.get_by_id(batch.id)

    async def list_audits(self) -> List[AuditBatch]:
        return await self.repository.get_all()

    async def get_audit(self, batch_id: UUID) -> Optional[AuditBatch]:
        return await self.repository.get_by_id(batch_id)
