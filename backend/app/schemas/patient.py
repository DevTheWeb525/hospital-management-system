from pydantic import BaseModel
from datetime import date
from typing import Optional


class PatientCreate(BaseModel):
    name: str
    date_of_birth: Optional[date] = None
    gender: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    blood_group: Optional[str] = None
    doctor_id: Optional[int] = None


class PatientUpdate(BaseModel):
    name: Optional[str] = None
    date_of_birth: Optional[date] = None
    gender: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    blood_group: Optional[str] = None
    doctor_id: Optional[int] = None
    status: Optional[str] = None


class PatientResponse(BaseModel):
    patient_id: int
    name: str
    date_of_birth: Optional[date] = None
    gender: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    blood_group: Optional[str] = None
    doctor_id: Optional[int] = None
    status: str

    class Config:
        from_attributes = True