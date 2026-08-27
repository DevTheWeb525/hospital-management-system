from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.database.models import Ward

from app.schemas.ward import (
    WardCreate,
    WardResponse
)


router = APIRouter(
    prefix="/wards",
    tags=["Wards"]
)


@router.post("/", response_model=WardResponse)
def create_ward(
    ward: WardCreate,
    db: Session = Depends(get_db)
):
    existing_ward = (
        db.query(Ward)
        .filter(Ward.name == ward.name)
        .first()
    )

    if existing_ward:
        raise HTTPException(
            status_code=400,
            detail="Ward already exists"
        )

    new_ward = Ward(
        name=ward.name,
        ward_type=ward.ward_type,
        floor=ward.floor
    )

    db.add(new_ward)
    db.commit()
    db.refresh(new_ward)

    return new_ward


@router.get("/", response_model=list[WardResponse])
def get_wards(
    db: Session = Depends(get_db)
):
    return db.query(Ward).all()


@router.get(
    "/{ward_id}",
    response_model=WardResponse
)
def get_ward(
    ward_id: int,
    db: Session = Depends(get_db)
):
    ward = (
        db.query(Ward)
        .filter(Ward.ward_id == ward_id)
        .first()
    )

    if ward is None:
        raise HTTPException(
            status_code=404,
            detail="Ward not found"
        )

    return ward