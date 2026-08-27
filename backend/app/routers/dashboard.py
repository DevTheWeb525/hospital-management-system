from datetime import date

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.security.dependencies import get_current_user
from app.database.connection import get_db
from app.database.models import (
    Patient,
    Doctor,
    Bed,
    Appointment,
    EmergencyCase
)


router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/summary")
def dashboard_summary(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    total_patients = (
        db.query(Patient)
        .count()
    )

    total_doctors = (
        db.query(Doctor)
        .count()
    )

    total_beds = (
        db.query(Bed)
        .count()
    )

    available_beds = (
        db.query(Bed)
        .filter(
            Bed.status == "AVAILABLE"
        )
        .count()
    )

    occupied_beds = (
        db.query(Bed)
        .filter(
            Bed.status == "OCCUPIED"
        )
        .count()
    )

    reserved_beds = (
        db.query(Bed)
        .filter(
            Bed.status == "RESERVED"
        )
        .count()
    )

    maintenance_beds = (
        db.query(Bed)
        .filter(
            Bed.status == "MAINTENANCE"
        )
        .count()
    )

    today_appointments = (
        db.query(Appointment)
        .filter(
            Appointment.appointment_date == date.today()
        )
        .count()
    )

    active_emergencies = (
        db.query(EmergencyCase)
        .filter(
            EmergencyCase.status.in_([
                "ACTIVE",
                "UNDER_TREATMENT"
            ])
        )
        .count()
    )

    return {
        "patients": {
            "total": total_patients
        },

        "doctors": {
            "total": total_doctors
        },

        "beds": {
            "total": total_beds,
            "available": available_beds,
            "occupied": occupied_beds,
            "reserved": reserved_beds,
            "maintenance": maintenance_beds
        },

        "appointments": {
            "today": today_appointments
        },

        "emergencies": {
            "active": active_emergencies
        }
    }

@router.get("/bed-status")
def bed_status(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    available = (
        db.query(Bed)
        .filter(Bed.status == "AVAILABLE")
        .count()
    )

    occupied = (
        db.query(Bed)
        .filter(Bed.status == "OCCUPIED")
        .count()
    )

    reserved = (
        db.query(Bed)
        .filter(Bed.status == "RESERVED")
        .count()
    )

    maintenance = (
        db.query(Bed)
        .filter(Bed.status == "MAINTENANCE")
        .count()
    )

    return {
        "available": available,
        "occupied": occupied,
        "reserved": reserved,
        "maintenance": maintenance
    }    