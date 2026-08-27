from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db

from app.database.models import (
    Prescription,
    Patient,
    Doctor
)

from app.schemas.prescription import (
    PrescriptionCreate,
    PrescriptionUpdate,
    PrescriptionResponse
)


router = APIRouter(
    prefix="/prescriptions",
    tags=["Prescriptions"]
)


# =================================
# CREATE
# =================================

@router.post(
    "/",
    response_model=PrescriptionResponse
)
def create_prescription(
    prescription_data: PrescriptionCreate,
    db: Session = Depends(get_db)
):

    patient = (
        db.query(Patient)
        .filter(
            Patient.patient_id ==
            prescription_data.patient_id
        )
        .first()
    )

    if patient is None:

        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )


    doctor = (
        db.query(Doctor)
        .filter(
            Doctor.doctor_id ==
            prescription_data.doctor_id
        )
        .first()
    )

    if doctor is None:

        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )


    new_prescription = Prescription(

        patient_id=
            prescription_data.patient_id,

        doctor_id=
            prescription_data.doctor_id,

        medicine=
            prescription_data.medicine,

        dosage=
            prescription_data.dosage,

        frequency=
            prescription_data.frequency,

        duration=
            prescription_data.duration,

        instructions=
            prescription_data.instructions
    )


    db.add(new_prescription)

    db.commit()

    db.refresh(new_prescription)

    return new_prescription


# =================================
# GET ALL
# =================================

@router.get(
    "/",
    response_model=list[PrescriptionResponse]
)
def get_prescriptions(
    db: Session = Depends(get_db)
):

    return (
        db.query(Prescription)
        .order_by(
            Prescription.prescription_id.desc()
        )
        .all()
    )


# =================================
# GET ONE
# =================================

@router.get(
    "/{prescription_id}",
    response_model=PrescriptionResponse
)
def get_prescription(
    prescription_id: int,
    db: Session = Depends(get_db)
):

    prescription = (
        db.query(Prescription)
        .filter(
            Prescription.prescription_id ==
            prescription_id
        )
        .first()
    )

    if prescription is None:

        raise HTTPException(
            status_code=404,
            detail="Prescription not found"
        )

    return prescription


# =================================
# UPDATE
# =================================

@router.put(
    "/{prescription_id}",
    response_model=PrescriptionResponse
)
def update_prescription(
    prescription_id: int,
    prescription_data: PrescriptionUpdate,
    db: Session = Depends(get_db)
):

    prescription = (
        db.query(Prescription)
        .filter(
            Prescription.prescription_id ==
            prescription_id
        )
        .first()
    )

    if prescription is None:

        raise HTTPException(
            status_code=404,
            detail="Prescription not found"
        )


    update_data = prescription_data.model_dump(
        exclude_unset=True
    )


    for field, value in update_data.items():

        setattr(
            prescription,
            field,
            value
        )


    db.commit()

    db.refresh(prescription)

    return prescription


# =================================
# DELETE
# =================================

@router.delete(
    "/{prescription_id}"
)
def delete_prescription(
    prescription_id: int,
    db: Session = Depends(get_db)
):

    prescription = (
        db.query(Prescription)
        .filter(
            Prescription.prescription_id ==
            prescription_id
        )
        .first()
    )

    if prescription is None:

        raise HTTPException(
            status_code=404,
            detail="Prescription not found"
        )


    db.delete(prescription)

    db.commit()


    return {
        "status": "success",
        "message": "Prescription deleted successfully"
    }