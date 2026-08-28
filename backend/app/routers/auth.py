from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.database.models import User

from app.schemas.auth import (
    RegisterRequest,
    LoginRequest,
    TokenResponse,
    UserResponse
)

from app.security.security import (
    hash_password,
    verify_password,
    create_access_token
)

from app.security.dependencies import (
    get_current_user,
    require_role
)


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


# ==========================================
# REGISTER
# ==========================================
@router.post(
    "/register",
    response_model=UserResponse
)
def register(
    register_data: RegisterRequest,
    db: Session = Depends(get_db)
):

    existing_user = (
        db.query(User)
        .filter(
            User.username ==
            register_data.username
        )
        .first()
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Username already exists"
        )


    existing_email = (
        db.query(User)
        .filter(
            User.email ==
            register_data.email
        )
        .first()
    )

    if existing_email:
        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )


    allowed_roles = {
        "DOCTOR",
        "RECEPTIONIST"
    }

    if register_data.role not in allowed_roles:
        raise HTTPException(
            status_code=400,
            detail="Invalid role"
        )


    new_user = User(
        username=register_data.username,
        email=register_data.email,
        password_hash=hash_password(
            register_data.password
        ),
        role=register_data.role
    )


    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


# ==========================================
# LOGIN
# ==========================================

@router.post(
    "/login",
    response_model=TokenResponse
)
def login(
    login_data: LoginRequest,
    db: Session = Depends(get_db)
):

    user = (
        db.query(User)
        .filter(
            User.username ==
            login_data.username
        )
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid username or password"
        )

    if not verify_password(
        login_data.password,
        user.password_hash
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid username or password"
        )

    if not user.is_active:
        raise HTTPException(
            status_code=403,
            detail="User account is inactive"
        )

    access_token = create_access_token({
        "sub": str(user.user_id),
        "username": user.username,
        "role": user.role
    })

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


# ==========================================
# CURRENT USER
# ==========================================

@router.get("/me")
def get_my_profile(
    current_user=Depends(get_current_user)
):

    return {

        "user_id":
            current_user.user_id,

        "username":
            current_user.username,

        "email":
            current_user.email,

        "role":
            current_user.role

    }


# ==========================================
# ADMIN TEST
# ==========================================

@router.get("/admin-test")
def admin_test(
    current_user=Depends(
        require_role("ADMIN")
    )
):

    return {

        "message":
            "Welcome Admin",

        "username":
            current_user.username

    }