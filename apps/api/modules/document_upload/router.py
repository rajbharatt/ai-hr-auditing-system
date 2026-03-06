from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from uuid import UUID

from config.database import get_db
from core.responses import success_response
from .schemas import DocumentResponse
from .service import DocumentUploadService
from .repository import DocumentRepository
from modules.audit.repository import AuditRepository
from jobs.tasks import process_document

router = APIRouter()

async def get_document_service(db: AsyncSession = Depends(get_db)) -> DocumentUploadService:
    repository = DocumentRepository(db)
    audit_repo = AuditRepository(db)
    return DocumentUploadService(repository, audit_repo)

@router.post("/upload", response_model=dict)
async def upload_document(
    audit_id: UUID = Form(...),
    document_requirement_id: int = Form(...),
    file: UploadFile = File(...),
    service: DocumentUploadService = Depends(get_document_service)
):
    try:
        document = await service.upload_document(audit_id, document_requirement_id, file)
        
        # Trigger Celery Task
        process_document.delay(str(document.id))
        
        return success_response(
            data=DocumentResponse.from_orm(document), 
            message="Document uploaded successfully and queued for processing"
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/audit/{audit_id}", response_model=dict)
async def get_audit_documents(
    audit_id: UUID,
    service: DocumentUploadService = Depends(get_document_service)
):
    documents = await service.get_audit_documents(audit_id)
    return success_response(data=[DocumentResponse.from_orm(d) for d in documents])
