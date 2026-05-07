from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from database import get_session
from models import SavedProfile, User
from pydantic import BaseModel
from typing import List

router = APIRouter(prefix="/saved", tags=["saved_profiles"])

class SaveRequest(BaseModel):
    user_id: int
    saved_user_id: int

@router.post("/")
def save_profile(request: SaveRequest, session: Session = Depends(get_session)):
    # Check if already saved
    statement = select(SavedProfile).where(
        SavedProfile.user_id == request.user_id,
        SavedProfile.saved_user_id == request.saved_user_id
    )
    existing = session.exec(statement).first()
    if existing:
        return {"message": "Profile already saved"}
    
    new_save = SavedProfile(**request.dict())
    session.add(new_save)
    session.commit()
    return {"message": "Profile saved successfully"}

@router.delete("/{user_id}/{saved_user_id}")
def unsave_profile(user_id: int, saved_user_id: int, session: Session = Depends(get_session)):
    statement = select(SavedProfile).where(
        SavedProfile.user_id == user_id,
        SavedProfile.saved_user_id == saved_user_id
    )
    save_item = session.exec(statement).first()
    if not save_item:
        raise HTTPException(status_code=404, detail="Saved profile not found")
    
    session.delete(save_item)
    session.commit()
    return {"message": "Profile unsaved successfully"}

@router.get("/{user_id}")
def get_saved_profiles(user_id: int, session: Session = Depends(get_session)):
    statement = select(SavedProfile).where(SavedProfile.user_id == user_id)
    results = session.exec(statement).all()
    return results
