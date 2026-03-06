from typing import List, Optional
from uuid import UUID
from modules.company.repository import CompanyRepository
from modules.company.schemas import CompanyCreate, CompanyUpdate
from modules.company.models import Company

class CompanyService:
    def __init__(self, repository: CompanyRepository):
        self.repository = repository

    async def create_company(self, company_data: CompanyCreate) -> Company:
        return await self.repository.create(company_data)

    async def get_companies(self) -> List[Company]:
        return await self.repository.get_all()

    async def get_company(self, company_id: UUID) -> Optional[Company]:
        return await self.repository.get_by_id(company_id)

    async def update_company(self, company_id: UUID, company_data: CompanyUpdate) -> Optional[Company]:
        return await self.repository.update(company_id, company_data)

    async def delete_company(self, company_id: UUID) -> bool:
        return await self.repository.delete(company_id)
