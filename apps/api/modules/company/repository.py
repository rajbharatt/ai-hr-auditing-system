from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import update, delete
from uuid import UUID
from typing import List, Optional
from modules.company.models import Company
from modules.company.schemas import CompanyCreate, CompanyUpdate

class CompanyRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(self, company_data: CompanyCreate) -> Company:
        company = Company(**company_data.model_dump())
        self.db.add(company)
        await self.db.flush()
        return company

    async def get_all(self) -> List[Company]:
        result = await self.db.execute(select(Company))
        return result.scalars().all()

    async def get_by_id(self, company_id: UUID) -> Optional[Company]:
        result = await self.db.execute(select(Company).where(Company.id == company_id))
        return result.scalar_one_or_none()

    async def update(self, company_id: UUID, company_data: CompanyUpdate) -> Optional[Company]:
        query = (
            update(Company)
            .where(Company.id == company_id)
            .values(**company_data.model_dump(exclude_unset=True))
            .returning(Company)
        )
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def delete(self, company_id: UUID) -> bool:
        query = delete(Company).where(Company.id == company_id)
        result = await self.db.execute(query)
        return result.rowcount > 0
