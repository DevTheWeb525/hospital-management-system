from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db

from app.database.models import (
    Bill,
    Patient,
    Admission
)

from app.schemas.billing import (
    BillCreate,
    BillUpdate,
    BillResponse
)


router = APIRouter(
    prefix="/billing",
    tags=["Billing"]
)


# =================================
# CREATE BILL
# =================================

@router.post(
    "/",
    response_model=BillResponse
)
def create_bill(
    bill_data: BillCreate,
    db: Session = Depends(get_db)
):

    patient = (
        db.query(Patient)
        .filter(
            Patient.patient_id ==
            bill_data.patient_id
        )
        .first()
    )

    if patient is None:

        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )


    if bill_data.admission_id is not None:

        admission = (
            db.query(Admission)
            .filter(
                Admission.admission_id ==
                bill_data.admission_id
            )
            .first()
        )

        if admission is None:

            raise HTTPException(
                status_code=404,
                detail="Admission not found"
            )


    if bill_data.amount <= 0:

        raise HTTPException(
            status_code=400,
            detail="Amount must be greater than zero"
        )


    new_bill = Bill(

        patient_id=
            bill_data.patient_id,

        admission_id=
            bill_data.admission_id,

        amount=
            bill_data.amount,

        payment_method=
            bill_data.payment_method,

        description=
            bill_data.description,

        payment_status="PENDING"
    )


    db.add(new_bill)

    db.commit()

    db.refresh(new_bill)


    return new_bill


# =================================
# GET ALL BILLS
# =================================

@router.get(
    "/",
    response_model=list[BillResponse]
)
def get_bills(
    db: Session = Depends(get_db)
):

    return (
        db.query(Bill)
        .order_by(
            Bill.bill_id.desc()
        )
        .all()
    )


# =================================
# GET SINGLE BILL
# =================================

@router.get(
    "/{bill_id}",
    response_model=BillResponse
)
def get_bill(
    bill_id: int,
    db: Session = Depends(get_db)
):

    bill = (
        db.query(Bill)
        .filter(
            Bill.bill_id == bill_id
        )
        .first()
    )

    if bill is None:

        raise HTTPException(
            status_code=404,
            detail="Bill not found"
        )

    return bill


# =================================
# UPDATE BILL
# =================================

@router.put(
    "/{bill_id}",
    response_model=BillResponse
)
def update_bill(
    bill_id: int,
    bill_data: BillUpdate,
    db: Session = Depends(get_db)
):

    bill = (
        db.query(Bill)
        .filter(
            Bill.bill_id == bill_id
        )
        .first()
    )

    if bill is None:

        raise HTTPException(
            status_code=404,
            detail="Bill not found"
        )


    update_data = bill_data.model_dump(
        exclude_unset=True
    )


    if "amount" in update_data:

        if update_data["amount"] <= 0:

            raise HTTPException(
                status_code=400,
                detail="Amount must be greater than zero"
            )


    if "payment_status" in update_data:

        allowed_statuses = {
            "PENDING",
            "PAID",
            "CANCELLED"
        }

        if (
            update_data["payment_status"]
            not in allowed_statuses
        ):

            raise HTTPException(
                status_code=400,
                detail="Invalid payment status"
            )


    for field, value in update_data.items():

        setattr(
            bill,
            field,
            value
        )


    db.commit()

    db.refresh(bill)


    return bill


# =================================
# DELETE BILL
# =================================

@router.delete(
    "/{bill_id}"
)
def delete_bill(
    bill_id: int,
    db: Session = Depends(get_db)
):

    bill = (
        db.query(Bill)
        .filter(
            Bill.bill_id == bill_id
        )
        .first()
    )

    if bill is None:

        raise HTTPException(
            status_code=404,
            detail="Bill not found"
        )


    db.delete(bill)

    db.commit()


    return {
        "status": "success",
        "message": "Bill deleted successfully"
    }