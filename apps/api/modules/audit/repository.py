from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import joinedload
from uuid import UUID
from typing import List, Optional
from modules.audit.models import AuditBatch, AuditRequiredDocument
from modules.audit.schemas import AuditBatchCreate

class AuditRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create_batch(self, data: AuditBatchCreate) -> AuditBatch:
        batch = AuditBatch(**data.model_dump())
        self.db.add(batch)
        await self.db.flush()
        return batch

    async def add_required_documents(self, documents: List[AuditRequiredDocument]):
        self.db.add_all(documents)
        await self.db.flush()

    async def get_all(self) -> List[AuditBatch]:
        result = await self.db.execute(
            select(AuditBatch).options(joinedload(AuditBatch.required_documents))
        )
        return result.unique().scalars().all()

    async def get_by_id(self, batch_id: UUID) -> Optional[AuditBatch]:
        result = await self.db.execute(
            select(AuditBatch)
            .where(AuditBatch.id == batch_id)
            .options(joinedload(AuditBatch.required_documents))
        )
        return result.unique().scalar_one_or_none()
