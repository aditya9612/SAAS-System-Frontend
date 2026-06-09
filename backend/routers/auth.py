from fastapi import APIRouter, HTTPException
from database import SessionLocal
from models import User
from schemas import UserCreate, UserLogin

from utils.security import (
    hash_password,
    verify_password,
    create_access_token
)

router = APIRouter()

# ------------------------
# REGISTER
# ------------------------
# ------------------------
# REGISTER
# ------------------------
@router.post("/auth/register")
def register(user: UserCreate):
    db = SessionLocal()

    # Email already exists check
    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    new_user = User(
        name=user.name,
        email=user.email,
        password=user.password
    )

    db.add(new_user)
    db.commit()

    return {
        "message": "User Registered Successfully"
    }

# ------------------------
# LOGIN
# ------------------------
@router.post("/auth/login")
def login(user: UserLogin):
    db = SessionLocal()

    db_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if not db_user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if not verify_password(
        user.password,
        db_user.password
    ):
        raise HTTPException(
            status_code=400,
            detail="Invalid password"
        )

    token = create_access_token(
        {"user_id": db_user.id}
    )

    return {
        "message": "Login Successful",
        "access_token": token
    }