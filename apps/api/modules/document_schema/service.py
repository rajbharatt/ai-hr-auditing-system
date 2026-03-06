from typing import List, Optional
from modules.document_schema.repository import DocumentRequirementRepository
from modules.document_schema.schemas import DocumentRequirementCreate
from modules.document_schema.models import DocumentRequirement

class DocumentRequirementService:
    def __init__(self, repository: DocumentRequirementRepository):
        self.repository = repository

    async def create_requirement(self, data: DocumentRequirementCreate) -> DocumentRequirement:
        return await self.repository.create(data)

    async def list_requirements(self) -> List[DocumentRequirement]:
        return await self.repository.get_all()

    async def get_by_code(self, code: str) -> Optional[DocumentRequirement]:
        return await self.repository.get_by_code(code)
