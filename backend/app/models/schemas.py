from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime

class UserBase(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr

class UserCreate(UserBase):
    password: str = Field(..., min_length=6)

class UserResponse(UserBase):
    user_id: str = Field(alias="_id")
    created_on: datetime
    last_update: datetime

    class Config:
        populate_by_name = True

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class NoteBase(BaseModel):
    note_title: str = Field(..., min_length=1, max_length=200)
    note_content: str

class NoteCreate(NoteBase):
    pass

class NoteUpdate(BaseModel):
    note_title: Optional[str] = Field(None, max_length=200)
    note_content: Optional[str] = None

class NoteResponse(NoteBase):
    note_id: str = Field(alias="_id")
    user_id: str
    created_on: datetime
    last_update: datetime

    class Config:
        populate_by_name = True
