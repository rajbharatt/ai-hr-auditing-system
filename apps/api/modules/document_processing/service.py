import re
from uuid import UUID
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from modules.document_upload.repository import DocumentRepository
from .models import DocumentMetadata

class DocumentProcessingService:
    def __init__(self, db: AsyncSession):
        self.db = db
        self.doc_repo = DocumentRepository(db)

    async def extract_metadata(self, document_id: UUID) -> List[DocumentMetadata]:
        doc = await self.doc_repo.get_by_id(document_id)
        if not doc:
            raise Exception("Document not found")
        
        metadata_items = []
        
        # Basic extraction logic (placeholder for Phase 2)
        filename = doc.file_name.lower()
        
        # Extract Year if present in filename
        year_match = re.search(r"(20\d{2})", filename)
        if year_match:
            item = DocumentMetadata(document_id=doc.id, key="year", value=year_match.group(1))
            metadata_items.append(item)
            
        # Simulated extraction metadata
        metadata_items.append(DocumentMetadata(document_id=doc.id, key="employee_count", value="100"))
        
        if metadata_items:
            for item in metadata_items:
                self.db.add(item)
            await self.db.flush()
            
        return metadata_items
