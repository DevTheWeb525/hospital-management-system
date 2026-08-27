from datetime import datetime

from pydantic import BaseModel


class BillCreate(BaseModel):

    patient_id: int

    admission_id: int | None = None

    amount: float

    payment_method: str | None = None

    description: str | None = None


class BillUpdate(BaseModel):

    amount: float | None = None

    payment_status: str | None = None

    payment_method: str | None = None

    description: str | None = None


class BillResponse(BaseModel):

    bill_id: int

    patient_id: int

    admission_id: int | None

    amount: float

    payment_status: str

    payment_method: str | None

    description: str | None

    created_at: datetime

    class Config:
        from_attributes = True