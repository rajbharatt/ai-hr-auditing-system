from typing import Generic, TypeVar, Optional, Any
from pydantic import BaseModel

T = TypeVar("T")

class StandardResponse(BaseModel, Generic[T]):
    success: bool = True
    data: Optional[T] = None
    message: str = "Success"
    error: Optional[str] = None

def success_response(data: Any = None, message: str = "Success") -> dict:
    return {
        "success": True,
        "data": data,
        "message": message,
        "error": None
    }

def error_response(message: str = "Error", error: str = "An error occurred") -> dict:
    return {
        "success": False,
        "data": None,
        "message": message,
        "error": error
    }
