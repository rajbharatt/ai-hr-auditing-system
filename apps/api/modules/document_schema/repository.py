from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List, Optional
from modules.document_schema.models import DocumentRequirement
from modules.document_schema.schemas import DocumentRequirementCreate

class DocumentRequirementRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(self, data: DocumentRequirementCreate) -> DocumentRequirement:
        obj = DocumentRequirement(**data.model_dump())
        self.db.add(obj)
        await self.db.flush()
        return obj

    async def get_all(self) -> List[DocumentRequirement]:
        result = await self.db.execute(select(DocumentRequirement))
        return result.scalars().all()

    async def get_by_code(self, code: str) -> Optional[DocumentRequirement]:
        result = await self.db.execute(select(DocumentRequirement).where(DocumentRequirement.document_code == code))
        return result.scalar_one_or_none()
