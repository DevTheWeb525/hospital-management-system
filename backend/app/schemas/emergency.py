from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class EmergencyCreate(BaseModel):
    patient_id: int
    doctor_id: int
    bed_id: int
    priority: str
    description: Optional[str] = None


class EmergencyUpdate(BaseModel):
    priority: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    doctor_id: Optional[int] = None
    bed_id: Optional[int] = None


class EmergencyResponse(BaseModel):
    emergency_id: int
    patient_id: int
    doctor_id: int
    bed_id: int
    priority: str
    description: Optional[str] = None
    status: str
    created_at: Optional[datetime] = None
    resolved_at: Optional[datetime] = None

    class Config:
        from_attributes = True