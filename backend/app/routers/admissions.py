from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db

from app.database.models import (
    Admission,
    Patient,
    Doctor,
    Bed
)

from app.schemas.admission import (
    AdmissionCreate,
    AdmissionUpdate,
    AdmissionResponse
)


router = APIRouter(
    prefix="/admissions",
    tags=["Admissions"]
)


@router.post(
    "/",
    response_model=AdmissionResponse
)
def create_admission(
    admission_data: AdmissionCreate,
    db: Session = Depends(get_db)
):

    # -------------------------
    # Check patient
    # -------------------------

    patient = (
        db.query(Patient)
        .filter(
            Patient.patient_id ==
            admission_data.patient_id
        )
        .first()
    )

    if patient is None:

        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )


    # -------------------------
    # Check doctor
    # -------------------------

    doctor = (
        db.query(Doctor)
        .filter(
            Doctor.doctor_id ==
            admission_data.doctor_id
        )
        .first()
    )

    if doctor is None:

        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )


    # -------------------------
    # Check bed
    # -------------------------

    bed = (
        db.query(Bed)
        .filter(
            Bed.bed_id ==
            admission_data.bed_id
        )
        .first()
    )

    if bed is None:

        raise HTTPException(
            status_code=404,
            detail="Bed not found"
        )


    # -------------------------
    # Check bed availability
    # -------------------------

    if bed.status != "AVAILABLE":

        raise HTTPException(
            status_code=409,
            detail="Selected bed is not available"
        )


    # -------------------------
    # Create admission
    # -------------------------

    new_admission = Admission(

        patient_id=
            admission_data.patient_id,

        doctor_id=
            admission_data.doctor_id,

        bed_id=
            admission_data.bed_id,

        status="ADMITTED"
    )


    # Occupy bed

    bed.status = "OCCUPIED"


    db.add(new_admission)

    db.commit()

    db.refresh(new_admission)


    return new_admission


# =================================
# GET ALL ADMISSIONS
# =================================

@router.get(
    "/",
    response_model=list[AdmissionResponse]
)
def get_admissions(
    db: Session = Depends(get_db)
):

    return (
        db.query(Admission)
        .all()
    )


# =================================
# GET SINGLE ADMISSION
# =================================

@router.get(
    "/{admission_id}",
    response_model=AdmissionResponse
)
def get_admission(
    admission_id: int,
    db: Session = Depends(get_db)
):

    admission = (
        db.query(Admission)
        .filter(
            Admission.admission_id ==
            admission_id
        )
        .first()
    )

    if admission is None:

        raise HTTPException(
            status_code=404,
            detail="Admission not found"
        )

    return admission


# =================================
# UPDATE ADMISSION
# =================================

@router.put(
    "/{admission_id}",
    response_model=AdmissionResponse
)
def update_admission(
    admission_id: int,
    admission_data: AdmissionUpdate,
    db: Session = Depends(get_db)
):

    admission = (
        db.query(Admission)
        .filter(
            Admission.admission_id ==
            admission_id
        )
        .first()
    )

    if admission is None:

        raise HTTPException(
            status_code=404,
            detail="Admission not found"
        )


    update_data = admission_data.model_dump(
        exclude_unset=True
    )


    # -------------------------
    # Handle discharge
    # -------------------------

    if (
        "status" in update_data
        and update_data["status"] == "DISCHARGED"
    ):

        admission.discharge_date = (
            datetime.utcnow()
        )


        bed = (
            db.query(Bed)
            .filter(
                Bed.bed_id ==
                admission.bed_id
            )
            .first()
        )


        if bed:

            bed.status = "AVAILABLE"


    # -------------------------
    # Update fields
    # -------------------------

    for field, value in update_data.items():

        setattr(
            admission,
            field,
            value
        )


    db.commit()

    db.refresh(admission)


    return admission


# =================================
# DELETE ADMISSION
# =================================

@router.delete(
    "/{admission_id}"
)
def delete_admission(
    admission_id: int,
    db: Session = Depends(get_db)
):

    admission = (
        db.query(Admission)
        .filter(
            Admission.admission_id ==
            admission_id
        )
        .first()
    )

    if admission is None:

        raise HTTPException(
            status_code=404,
            detail="Admission not found"
        )


    # Free bed before deleting

    bed = (
        db.query(Bed)
        .filter(
            Bed.bed_id ==
            admission.bed_id
        )
        .first()
    )


    if bed:

        bed.status = "AVAILABLE"


    db.delete(admission)

    db.commit()


    return {
        "status": "success",
        "message": "Admission deleted successfully"
    }