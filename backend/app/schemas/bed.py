from pydantic import BaseModel
from typing import Optional


class BedCreate(BaseModel):
    ward_id: int
    bed_number: str
    bed_type: Optional[str] = None
    status: str = "AVAILABLE"


class BedUpdate(BaseModel):
    bed_number: Optional[str] = None
    bed_type: Optional[str] = None
    status: Optional[str] = None


class BedResponse(BaseModel):
    bed_id: int
    ward_id: int
    bed_number: str
    bed_type: Optional[str] = None
    status: str

    class Config:
        from_attributes = True