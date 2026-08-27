from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.database.models import Bed, Ward

from app.schemas.bed import (
    BedCreate,
    BedUpdate,
    BedResponse
)


router = APIRouter(
    prefix="/beds",
    tags=["Beds"]
)


@router.post("/", response_model=BedResponse)
def create_bed(
    bed: BedCreate,
    db: Session = Depends(get_db)
):
    ward = (
        db.query(Ward)
        .filter(Ward.ward_id == bed.ward_id)
        .first()
    )

    if ward is None:
        raise HTTPException(
            status_code=404,
            detail="Ward not found"
        )

    existing_bed = (
        db.query(Bed)
        .filter(
            Bed.ward_id == bed.ward_id,
            Bed.bed_number == bed.bed_number
        )
        .first()
    )

    if existing_bed:
        raise HTTPException(
            status_code=400,
            detail="Bed number already exists in this ward"
        )

    new_bed = Bed(
        ward_id=bed.ward_id,
        bed_number=bed.bed_number,
        bed_type=bed.bed_type,
        status=bed.status
    )

    db.add(new_bed)
    db.commit()
    db.refresh(new_bed)

    return new_bed


@router.get("/", response_model=list[BedResponse])
def get_beds(
    db: Session = Depends(get_db)
):
    return db.query(Bed).all()


@router.get(
    "/{bed_id}",
    response_model=BedResponse
)
def get_bed(
    bed_id: int,
    db: Session = Depends(get_db)
):
    bed = (
        db.query(Bed)
        .filter(Bed.bed_id == bed_id)
        .first()
    )

    if bed is None:
        raise HTTPException(
            status_code=404,
            detail="Bed not found"
        )

    return bed


@router.put(
    "/{bed_id}",
    response_model=BedResponse
)
def update_bed(
    bed_id: int,
    bed_data: BedUpdate,
    db: Session = Depends(get_db)
):
    bed = (
        db.query(Bed)
        .filter(Bed.bed_id == bed_id)
        .first()
    )

    if bed is None:
        raise HTTPException(
            status_code=404,
            detail="Bed not found"
        )

    update_data = bed_data.model_dump(
        exclude_unset=True
    )

    for field, value in update_data.items():
        setattr(bed, field, value)

    db.commit()
    db.refresh(bed)

    return bed

@router.delete("/{bed_id}")
def delete_bed(
    bed_id: int,
    db: Session = Depends(get_db)
):
    bed = (
        db.query(Bed)
        .filter(Bed.bed_id == bed_id)
        .first()
    )

    if bed is None:
        raise HTTPException(
            status_code=404,
            detail="Bed not found"
        )

    db.delete(bed)
    db.commit()

    return {
        "message": "Bed deleted successfully"
    }    