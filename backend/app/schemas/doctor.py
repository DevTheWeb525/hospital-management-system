from pydantic import BaseModel
from typing import Optional


class DoctorCreate(BaseModel):
    user_id: Optional[int] = None
    department_id: int
    name: str
    specialization: Optional[str] = None
    phone: Optional[str] = None
    availability_status: str = "AVAILABLE"


class DoctorResponse(BaseModel):
    doctor_id: int
    user_id: Optional[int] = None
    department_id: int
    name: str
    specialization: Optional[str] = None
    phone: Optional[str] = None
    availability_status: str

    class Config:
        from_attributes = True

class DoctorUpdate(BaseModel):

    name: Optional[str] = None

    department_id: Optional[int] = None

    specialization: Optional[str] = None

    phone: Optional[str] = None

    availability_status: Optional[str] = None        