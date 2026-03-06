from sqlalchemy import Column, String, Boolean, Integer
from config.database import Base

class DocumentRequirement(Base):
    __tablename__ = "document_requirements"

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(100), nullable=False)
    document_code = Column(String(50), nullable=False, unique=True)
    description = Column(String(255), nullable=True)
    required = Column(Boolean, default=True)
