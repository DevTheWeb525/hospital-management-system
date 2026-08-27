from datetime import datetime

from pydantic import BaseModel


class AdmissionCreate(BaseModel):

    patient_id: int
    doctor_id: int
    bed_id: int


class AdmissionUpdate(BaseModel):

    patient_id: int | None = None
    doctor_id: int | None = None
    bed_id: int | None = None
    status: str | None = None


class AdmissionResponse(BaseModel):

    admission_id: int

    patient_id: int
    doctor_id: int
    bed_id: int

    admission_date: datetime
    discharge_date: datetime | None

    status: str

    class Config:
        from_attributes = True