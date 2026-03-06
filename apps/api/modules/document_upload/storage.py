import os
import shutil
from pathlib import Path
from fastapi import UploadFile

class LocalStorage:
    def __init__(self, base_path: str = "storage"):
        # Use absolute path if the process might run from different directories
        self.base_path = Path(os.path.abspath(base_path))
        self.base_path.mkdir(parents=True, exist_ok=True)

    def get_upload_path(self, company_id: str, audit_id: str) -> Path:
        path = self.base_path / str(company_id) / str(audit_id) / "documents"
        path.mkdir(parents=True, exist_ok=True)
        return path

    async def save_file(self, file: UploadFile, company_id: str, audit_id: str) -> str:
        upload_dir = self.get_upload_path(company_id, audit_id)
        file_path = upload_dir / file.filename
        
        # Handle filename collisions if necessary, but for now using original filename
        with file_path.open("wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        return str(file_path)

    def delete_file(self, file_path: str):
        path = Path(file_path)
        if path.exists():
            path.unlink()

storage = LocalStorage()
