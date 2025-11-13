from fastapi import APIRouter, HTTPException, Depends, status
from app.models.schemas import UserCreate, UserLogin, UserResponse, TokenResponse
from app.db.mongo import get_db
from app.core.security import hash_password, verify_password, create_access_token
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime
from uuid import uuid4
import re

router = APIRouter()

EMAIL_REGEX = re.compile(r'^[^\s@]+@[^\s@]+\.[^\s@]+$')

async def get_user_by_email(db: AsyncIOMotorDatabase, email: str):
    return await db.users.find_one({"email": email})

@router.post("/signup", response_model=TokenResponse)
async def signup(user_data: UserCreate):
    db = get_db()
    
    if await get_user_by_email(db, user_data.email):
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user_doc = {
        "_id": str(uuid4()),
        "username": user_data.username,
        "email": user_data.email,
        "password": hash_password(user_data.password),
        "created_on": datetime.utcnow(),
        "last_update": datetime.utcnow()
    }
    
    result = await db.users.insert_one(user_doc)
    
    token = create_access_token({"sub": user_doc["_id"]})
    
    return {
        "access_token": token,
        "user": {
            "user_id": user_doc["_id"],
            "_id": user_doc["_id"],
            "username": user_doc["username"],
            "email": user_doc["email"],
            "created_on": user_doc["created_on"],
            "last_update": user_doc["last_update"]
        }
    }

@router.post("/signin", response_model=TokenResponse)
async def signin(credentials: UserLogin):
    db = get_db()
    user = await get_user_by_email(db, credentials.email)
    
    if not user or not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_access_token({"sub": user["_id"]})
    
    return {
        "access_token": token,
        "user": {
            "user_id": user["_id"],
            "_id": user["_id"],
            "username": user["username"],
            "email": user["email"],
            "created_on": user["created_on"],
            "last_update": user["last_update"]
        }
    }
