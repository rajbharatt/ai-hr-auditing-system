import asyncio
from sqlalchemy.ext.asyncio import AsyncSession
from config.database import async_session_maker
from modules.document_schema.models import DocumentRequirement
from sqlalchemy import select

async def seed_document_requirements():
    requirements = [
        {
            "name": "Attendance Register",
            "document_code": "ATTENDANCE_REGISTER",
            "description": "Monthly attendance register of all employees",
            "required": True
        },
        {
            "name": "Salary Sheet",
            "document_code": "SALARY_SHEET",
            "description": "Monthly salary/wages register",
            "required": True
        },
        {
            "name": "PF ECR",
            "document_code": "PF_ECR",
            "description": "Provident Fund Electronic Challan cum Return",
            "required": True
        },
        {
            "name": "PF Challan",
            "document_code": "PF_CHALLAN",
            "description": "Proof of PF payment",
            "required": True
        },
        {
            "name": "ESIC Report",
            "document_code": "ESIC_REPORT",
            "description": "ESIC contribution report",
            "required": True
        },
        {
            "name": "Bank Payment Proof",
            "document_code": "BANK_PAYMENT_PROOF",
            "description": "Proof of salary payment through bank",
            "required": True
        }
    ]

    async with async_session_maker() as session:
        for req_data in requirements:
            # Check if exists
            stmt = select(DocumentRequirement).where(DocumentRequirement.document_code == req_data["document_code"])
            result = await session.execute(stmt)
            if not result.scalar_one_or_none():
                req = DocumentRequirement(**req_data)
                session.add(req)
                print(f"Adding: {req_data['document_code']}")
            else:
                print(f"Skipping: {req_data['document_code']} (exists)")
        
        await session.commit()
    print("Seeding completed.")

if __name__ == "__main__":
    asyncio.run(seed_document_requirements())
