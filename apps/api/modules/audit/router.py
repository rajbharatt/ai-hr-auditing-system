from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from uuid import UUID
from typing import List
from config.database import get_db
from modules.audit.schemas import AuditBatchCreate, AuditBatchResponse
from modules.audit.repository import AuditRepository
from modules.audit.service import AuditService
from modules.document_schema.repository import DocumentRequirementRepository
from core.responses import success_response, StandardResponse
from core.exceptions import NotFoundException

router = APIRouter()

def get_audit_service(db: AsyncSession = Depends(get_db)) -> AuditService:
    repository = AuditRepository(db)
    doc_repo = DocumentRequirementRepository(db)
    return AuditService(repository, doc_repo)

@router.post("/", response_model=StandardResponse[AuditBatchResponse], status_code=status.HTTP_201_CREATED)
async def create_audit(
    data: AuditBatchCreate,
    service: AuditService = Depends(get_audit_service)
):
    audit = await service.create_audit(data)
    return success_response(data=audit, message="Audit batch created successfully")

@router.get("/", response_model=StandardResponse[List[AuditBatchResponse]])
async def list_audits(
    service: AuditService = Depends(get_audit_service)
):
    audits = await service.list_audits()
    return success_response(data=audits)

@router.get("/{id}", response_model=StandardResponse[AuditBatchResponse])
async def get_audit(
    id: UUID,
    service: AuditService = Depends(get_audit_service)
):
    batch = await service.get_audit(id)
    if not batch:
        raise NotFoundException(detail="Audit batch not found")
    return success_response(data=batch)
