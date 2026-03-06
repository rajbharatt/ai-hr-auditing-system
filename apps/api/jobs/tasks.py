import asyncio
from .celery_worker import celery_app
from modules.document_upload.models import UploadStatus
from modules.document_upload.repository import DocumentRepository
from modules.document_processing.service import DocumentProcessingService
from config.database import async_session_maker

@celery_app.task(name="process_document")
def process_document(document_id: str):
    """
    Background task to process document and extract metadata.
    Since Celery is sync, we need to run async code inside it.
    """
    loop = asyncio.get_event_loop()
    if loop.is_running():
        # In some envs, loop might be already running
        return asyncio.run_coroutine_threadsafe(_async_process_document(document_id), loop).result()
    else:
        return loop.run_until_complete(_async_process_document(document_id))

async def _async_process_document(document_id: str):
    async with async_session_maker() as db:
        doc_repo = DocumentRepository(db)
        # Update status to PROCESSING
        await doc_repo.update_status(document_id, UploadStatus.PROCESSING)
        await db.commit()
        
        # Extract metadata
        processing_service = DocumentProcessingService(db)
        try:
            metadata = await processing_service.extract_metadata(document_id)
            # Update status to PROCESSED
            await doc_repo.update_status(document_id, UploadStatus.PROCESSED)
            await db.commit()
            return {"status": "success", "document_id": document_id, "metadata_count": len(metadata)}
        except Exception as e:
            await doc_repo.update_status(document_id, UploadStatus.FAILED)
            await db.commit()
            return {"status": "failed", "document_id": document_id, "error": str(e)}
