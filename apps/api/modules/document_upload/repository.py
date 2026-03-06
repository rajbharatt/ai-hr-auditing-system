from typing import List, Optional
from uuid import UUID
from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import AsyncSession
from .models import Document, UploadStatus

class DocumentRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(self, document: Document) -> Document:
        self.db.add(document)
        await self.db.flush()
        return document

    async def get_by_id(self, document_id: UUID) -> Optional[Document]:
        result = await self.db.execute(select(Document).where(Document.id == document_id))
        return result.scalar_one_or_none()

    async def get_by_audit_id(self, audit_id: UUID) -> List[Document]:
        result = await self.db.execute(select(Document).where(Document.id == audit_id))
        return result.scalars().all()

    async def update_status(self, document_id: UUID, status: UploadStatus) -> Optional[Document]:
        doc = await self.get_by_id(document_id)
        if doc:
            doc.processing_status = status
            await self.db.flush()
        return doc

    async def delete(self, document_id: UUID) -> bool:
        doc = await self.get_by_id(document_id)
        if doc:
            await self.db.delete(doc)
            return True
        return False
