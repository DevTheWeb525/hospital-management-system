from pydantic import BaseModel
from typing import Optional


class WardCreate(BaseModel):
    name: str
    ward_type: Optional[str] = None
    floor: Optional[int] = None


class WardResponse(BaseModel):
    ward_id: int
    name: str
    ward_type: Optional[str] = None
    floor: Optional[int] = None

    class Config:
        from_attributes = True