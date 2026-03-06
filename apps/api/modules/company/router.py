from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from uuid import UUID
from typing import List
from config.database import get_db
from modules.company.schemas import CompanyCreate, CompanyUpdate, CompanyResponse
from modules.company.repository import CompanyRepository
from modules.company.service import CompanyService
from core.responses import success_response, StandardResponse
from core.exceptions import NotFoundException

router = APIRouter()

def get_company_service(db: AsyncSession = Depends(get_db)) -> CompanyService:
    repository = CompanyRepository(db)
    return CompanyService(repository)

@router.post("/", response_model=StandardResponse[CompanyResponse], status_code=status.HTTP_201_CREATED)
async def create_company(
    company_data: CompanyCreate,
    service: CompanyService = Depends(get_company_service)
):
    company = await service.create_company(company_data)
    return success_response(data=company, message="Company created successfully")

@router.get("/", response_model=StandardResponse[List[CompanyResponse]])
async def list_companies(
    service: CompanyService = Depends(get_company_service)
):
    companies = await service.get_companies()
    return success_response(data=companies)

@router.get("/{id}", response_model=StandardResponse[CompanyResponse])
async def get_company(
    id: UUID,
    service: CompanyService = Depends(get_company_service)
):
    company = await service.get_company(id)
    if not company:
        raise NotFoundException(detail="Company not found")
    return success_response(data=company)

@router.patch("/{id}", response_model=StandardResponse[CompanyResponse])
async def update_company(
    id: UUID,
    company_data: CompanyUpdate,
    service: CompanyService = Depends(get_company_service)
):
    company = await service.update_company(id, company_data)
    if not company:
        raise NotFoundException(detail="Company not found")
    return success_response(data=company, message="Company updated successfully")

@router.delete("/{id}", response_model=StandardResponse)
async def delete_company(
    id: UUID,
    service: CompanyService = Depends(get_company_service)
):
    success = await service.delete_company(id)
    if not success:
        raise NotFoundException(detail="Company not found")
    return success_response(message="Company deleted successfully")
