from datetime import datetime

from pydantic import BaseModel


class PrescriptionCreate(BaseModel):

    patient_id: int
    doctor_id: int
    medicine: str
    dosage: str
    frequency: str
    duration: str
    instructions: str | None = None


class PrescriptionUpdate(BaseModel):

    medicine: str | None = None
    dosage: str | None = None
    frequency: str | None = None
    duration: str | None = None
    instructions: str | None = None


class PrescriptionResponse(BaseModel):

    prescription_id: int

    patient_id: int
    doctor_id: int

    medicine: str
    dosage: str
    frequency: str
    duration: str

    instructions: str | None

    created_at: datetime

    class Config:
        from_attributes = True