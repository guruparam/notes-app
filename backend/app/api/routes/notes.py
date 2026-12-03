from fastapi import APIRouter, HTTPException, Depends, status, Header
from app.models.schemas import NoteCreate, NoteResponse, NoteUpdate
from app.db.mongo import get_db
from app.core.security import decode_token
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime
from uuid import uuid4
from typing import Optional

router = APIRouter()

async def get_current_user(authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid token")
    
    token = authorization.split(" ")[1]
    payload = decode_token(token)
    
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    return payload["sub"]

@router.get("", response_model=list[NoteResponse])
async def get_notes(user_id: str = Depends(get_current_user)):
    db = get_db()
    notes = await db.notes.find({"user_id": user_id}).to_list(length=None)
    
    return [
        {
            "note_id": note["_id"],
            "_id": note["_id"],
            "note_title": note["note_title"],
            "note_content": note["note_content"],
            "user_id": note["user_id"],
            "created_on": note["created_on"],
            "last_update": note["last_update"]
        }
        for note in notes
    ]

@router.get("/{note_id}", response_model=NoteResponse)
async def get_note(note_id: str, user_id: str = Depends(get_current_user)):
    db = get_db()

    # Scope by owner: another user's note is reported as not found, never as forbidden.
    note = await db.notes.find_one({"_id": note_id, "user_id": user_id})
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")

    return {
        "note_id": note["_id"],
        "_id": note["_id"],
        "note_title": note["note_title"],
        "note_content": note["note_content"],
        "user_id": note["user_id"],
        "created_on": note["created_on"],
        "last_update": note["last_update"]
    }

@router.post("", response_model=NoteResponse)
async def create_note(note_data: NoteCreate, user_id: str = Depends(get_current_user)):
    db = get_db()
    
    note_doc = {
        "_id": str(uuid4()),
        "user_id": user_id,
        "note_title": note_data.note_title,
        "note_content": note_data.note_content,
        "created_on": datetime.utcnow(),
        "last_update": datetime.utcnow()
    }
    
    await db.notes.insert_one(note_doc)
    
    return {
        "note_id": note_doc["_id"],
        "_id": note_doc["_id"],
        "note_title": note_doc["note_title"],
        "note_content": note_doc["note_content"],
        "user_id": note_doc["user_id"],
        "created_on": note_doc["created_on"],
        "last_update": note_doc["last_update"]
    }

@router.put("/{note_id}", response_model=NoteResponse)
async def update_note(note_id: str, note_data: NoteUpdate, user_id: str = Depends(get_current_user)):
    db = get_db()
    
    note = await db.notes.find_one({"_id": note_id, "user_id": user_id})
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    
    update_dict = {}
    if note_data.note_title:
        update_dict["note_title"] = note_data.note_title
    if note_data.note_content is not None:
        update_dict["note_content"] = note_data.note_content
    
    update_dict["last_update"] = datetime.utcnow()
    
    await db.notes.update_one({"_id": note_id}, {"$set": update_dict})
    
    updated_note = await db.notes.find_one({"_id": note_id})
    
    return {
        "note_id": updated_note["_id"],
        "_id": updated_note["_id"],
        "note_title": updated_note["note_title"],
        "note_content": updated_note["note_content"],
        "user_id": updated_note["user_id"],
        "created_on": updated_note["created_on"],
        "last_update": updated_note["last_update"]
    }

@router.delete("/{note_id}")
async def delete_note(note_id: str, user_id: str = Depends(get_current_user)):
    db = get_db()
    
    result = await db.notes.delete_one({"_id": note_id, "user_id": user_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Note not found")
    
    return {"message": "Note deleted successfully"}
