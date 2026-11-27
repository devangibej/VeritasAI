import uuid
from datetime import datetime
from fastapi import APIRouter, HTTPException, status, Depends
from app.models.user import (
    UserRegister, UserLogin, UserResponse, TokenResponse,
    ForgotPasswordRequest, ResetPasswordRequest, UserProfileUpdate
)
from app.database.db import db_manager
from app.utils.security import (
    hash_password, verify_password, create_access_token, get_current_user, get_required_user
)

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

@router.post("/register", response_model=TokenResponse)
async def register(user_data: UserRegister):
    # Check if user already exists
    existing = db_manager.find_one("users", {"email": user_data.email.lower()})
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email address already exists."
        )

    user_id = f"usr_{uuid.uuid4().hex[:12]}"
    hashed_pwd = hash_password(user_data.password)

    user_doc = {
        "_id": user_id,
        "full_name": user_data.full_name,
        "email": user_data.email.lower(),
        "password_hash": hashed_pwd,
        "organization": user_data.organization or "Independent Researcher",
        "role": user_data.role or "Forensic Analyst",
        "created_at": datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
    }

    db_manager.insert_one("users", user_doc)

    # Generate token
    token = create_access_token({"sub": user_id, "email": user_doc["email"]})
    
    user_response = UserResponse(
        id=user_id,
        full_name=user_doc["full_name"],
        email=user_doc["email"],
        organization=user_doc["organization"],
        role=user_doc["role"],
        created_at=user_doc["created_at"]
    )

    return TokenResponse(access_token=token, user=user_response)

@router.post("/login", response_model=TokenResponse)
async def login(credentials: UserLogin):
    user = db_manager.find_one("users", {"email": credentials.email.lower()})
    if not user or not verify_password(credentials.password, user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password."
        )

    user_id = str(user.get("_id", ""))
    token = create_access_token({"sub": user_id, "email": user["email"]})

    user_response = UserResponse(
        id=user_id,
        full_name=user["full_name"],
        email=user["email"],
        organization=user.get("organization", "Independent Researcher"),
        role=user.get("role", "Forensic Analyst"),
        created_at=str(user.get("created_at", ""))
    )

    return TokenResponse(access_token=token, user=user_response)

@router.get("/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_required_user)):
    return UserResponse(
        id=str(current_user.get("_id", "")),
        full_name=current_user["full_name"],
        email=current_user["email"],
        organization=current_user.get("organization", "Independent Researcher"),
        role=current_user.get("role", "Forensic Analyst"),
        created_at=str(current_user.get("created_at", ""))
    )

@router.put("/profile", response_model=UserResponse)
async def update_profile(update_data: UserProfileUpdate, current_user: dict = Depends(get_required_user)):
    user_id = str(current_user.get("_id", ""))
    updates = {}
    if update_data.full_name:
        updates["full_name"] = update_data.full_name
    if update_data.organization:
        updates["organization"] = update_data.organization
    if update_data.bio:
        updates["bio"] = update_data.bio

    if updates:
        db_manager.update_one("users", {"_id": user_id}, updates)
        current_user.update(updates)

    return UserResponse(
        id=user_id,
        full_name=current_user["full_name"],
        email=current_user["email"],
        organization=current_user.get("organization", "Independent Researcher"),
        role=current_user.get("role", "Forensic Analyst"),
        created_at=str(current_user.get("created_at", ""))
    )

@router.post("/forgot-password")
async def forgot_password(req: ForgotPasswordRequest):
    user = db_manager.find_one("users", {"email": req.email.lower()})
    # Secure design: always return success message so emails cannot be enumerated
    reset_code = "VERITAS-" + uuid.uuid4().hex[:6].upper()
    if user:
        db_manager.update_one("users", {"email": req.email.lower()}, {"reset_code": reset_code})
    return {
        "message": "If this email is registered, password reset instructions have been generated.",
        "demonstration_reset_code": reset_code  # For college project demo convenience
    }

@router.post("/reset-password")
async def reset_password(req: ResetPasswordRequest):
    user = db_manager.find_one("users", {"email": req.email.lower()})
    if not user or user.get("reset_code") != req.reset_code:
        raise HTTPException(status_code=400, detail="Invalid or expired reset code.")

    new_hash = hash_password(req.new_password)
    db_manager.update_one("users", {"email": req.email.lower()}, {
        "password_hash": new_hash,
        "reset_code": None
    })

    return {"message": "Password successfully reset. You may now log in with your new credentials."}
