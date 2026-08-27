from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.database.models import (
    EmergencyCase,
    Patient,
    Doctor,
    Bed
)

from app.schemas.emergency import (
    EmergencyCreate,
    EmergencyUpdate,
    EmergencyResponse
)


router = APIRouter(
    prefix="/emergencies",
    tags=["Emergency Cases"]
)


@router.post(
    "/",
    response_model=EmergencyResponse
)
def create_emergency(
    emergency: EmergencyCreate,
    db: Session = Depends(get_db)
):

    # -------------------------
    # Check patient
    # -------------------------

    patient = (
        db.query(Patient)
        .filter(
            Patient.patient_id == emergency.patient_id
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
            Doctor.doctor_id == emergency.doctor_id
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
            Bed.bed_id == emergency.bed_id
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
    # Validate priority
    # -------------------------

    allowed_priorities = {
        "CRITICAL",
        "HIGH",
        "MEDIUM",
        "LOW"
    }

    if emergency.priority not in allowed_priorities:
        raise HTTPException(
            status_code=400,
            detail="Invalid emergency priority"
        )

    # -------------------------
    # Create emergency case
    # -------------------------

    new_emergency = EmergencyCase(
        patient_id=emergency.patient_id,
        doctor_id=emergency.doctor_id,
        bed_id=emergency.bed_id,
        priority=emergency.priority,
        description=emergency.description,
        status="ACTIVE"
    )

    # -------------------------
    # Occupy bed
    # -------------------------

    bed.status = "OCCUPIED"

    db.add(new_emergency)
    db.commit()
    db.refresh(new_emergency)

    return new_emergency


@router.get(
    "/",
    response_model=list[EmergencyResponse]
)
def get_emergencies(
    db: Session = Depends(get_db)
):
    return db.query(EmergencyCase).all()

@router.get(
    "/{emergency_id}",
    response_model=EmergencyResponse
)
def get_emergency(
    emergency_id: int,
    db: Session = Depends(get_db)
):
    emergency = (
        db.query(EmergencyCase)
        .filter(
            EmergencyCase.emergency_id == emergency_id
        )
        .first()
    )

    if emergency is None:
        raise HTTPException(
            status_code=404,
            detail="Emergency case not found"
        )

    return emergency

@router.put(
    "/{emergency_id}",
    response_model=EmergencyResponse
)
def update_emergency(
    emergency_id: int,
    emergency_data: EmergencyUpdate,
    db: Session = Depends(get_db)
):
    emergency = (
        db.query(EmergencyCase)
        .filter(
            EmergencyCase.emergency_id == emergency_id
        )
        .first()
    )

    if emergency is None:
        raise HTTPException(
            status_code=404,
            detail="Emergency case not found"
        )

    update_data = emergency_data.model_dump(
        exclude_unset=True
    )

    # -------------------------
    # Handle status
    # -------------------------

    if "status" in update_data:

        allowed_statuses = {
            "ACTIVE",
            "UNDER_TREATMENT",
            "RESOLVED"
        }

        if update_data["status"] not in allowed_statuses:
            raise HTTPException(
                status_code=400,
                detail="Invalid emergency status"
            )

        if update_data["status"] == "RESOLVED":
            emergency.resolved_at = datetime.utcnow()

            # Free the bed
            bed = (
                db.query(Bed)
                .filter(
                    Bed.bed_id == emergency.bed_id
                )
                .first()
            )

            if bed:
                bed.status = "AVAILABLE"

    # -------------------------
    # Update fields
    # -------------------------

    for field, value in update_data.items():
        setattr(emergency, field, value)

    db.commit()
    db.refresh(emergency)

    return emergency    

