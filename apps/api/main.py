from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError

from modules.company.router import router as company_router
from modules.document_schema.router import router as document_router
from modules.audit.router import router as audit_router
from modules.document_upload.router import router as document_upload_router
from core.exceptions import APIException
from core.responses import error_response

def create_app() -> FastAPI:
    app = FastAPI(
        title="HR Audit Management System API",
        description="Phase 2 - Document Management & Intelligence",
        version="2.0.0"
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"], # In production, restrict this
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.exception_handler(APIException)
    async def api_exception_handler(request, exc: APIException):
        return JSONResponse(
            status_code=exc.status_code,
            content=error_response(message=exc.detail, error=exc.error_code)
        )

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(request, exc: RequestValidationError):
        return JSONResponse(
            status_code=422,
            content=error_response(message="Validation Error", error=str(exc.errors()))
        )

    @app.exception_handler(Exception)
    async def general_exception_handler(request, exc: Exception):
        return JSONResponse(
            status_code=500,
            content=error_response(message="Internal Server Error", error=str(exc))
        )

    app.include_router(company_router, prefix="/api/v1/companies", tags=["Companies"])
    app.include_router(document_router, prefix="/api/v1/document-requirements", tags=["Document Requirements"])
    app.include_router(audit_router, prefix="/api/v1/audits", tags=["Audits"])
    app.include_router(document_upload_router, prefix="/api/v1/documents", tags=["Document Upload"])

    @app.get("/health")
    def health_check():
        return {"status": "ok"}
        
    return app

app = create_app()
