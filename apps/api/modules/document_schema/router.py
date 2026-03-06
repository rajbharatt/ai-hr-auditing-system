from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from config.database import get_db
from modules.document_schema.schemas import DocumentRequirementCreate, DocumentRequirementResponse
from modules.document_schema.repository import DocumentRequirementRepository
from modules.document_schema.service import DocumentRequirementService
from core.responses import success_response, StandardResponse

router = APIRouter()

def get_document_service(db: AsyncSession = Depends(get_db)) -> DocumentRequirementService:
    repository = DocumentRequirementRepository(db)
    return DocumentRequirementService(repository)

@router.post("/", response_model=StandardResponse[DocumentRequirementResponse], status_code=status.HTTP_201_CREATED)
async def create_requirement(
    data: DocumentRequirementCreate,
    service: DocumentRequirementService = Depends(get_document_service)
):
    requirement = await service.create_requirement(data)
    return success_response(data=requirement, message="Document requirement created successfully")

@router.get("/", response_model=StandardResponse[List[DocumentRequirementResponse]])
async def list_requirements(
    service: DocumentRequirementService = Depends(get_document_service)
):
    requirements = await service.list_requirements()
    return success_response(data=requirements)
