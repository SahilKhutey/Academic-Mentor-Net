from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select, desc
from database import get_session
from models import Activity, ActivityType, User
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

router = APIRouter(prefix="/activities", tags=["activities"])

class ActivityCreate(BaseModel):
    user_id: int
    type: ActivityType
    content: str
    title: Optional[str] = None
    link: Optional[str] = None

@router.post("/", response_model=Activity)
def create_activity(activity_data: ActivityCreate, session: Session = Depends(get_session)):
    activity = Activity(**activity_data.dict())
    session.add(activity)
    session.commit()
    session.refresh(activity)
    return activity

@router.get("/", response_model=List[Activity])
def list_activities(
    limit: int = 20,
    offset: int = 0,
    session: Session = Depends(get_session)
):
    statement = select(Activity).order_by(desc(Activity.timestamp)).limit(limit).offset(offset)
    results = session.exec(statement).all()
    return results

@router.get("/user/{user_id}", response_model=List[Activity])
def get_user_activities(user_id: int, session: Session = Depends(get_session)):
    statement = select(Activity).where(Activity.user_id == user_id).order_by(desc(Activity.timestamp))
    results = session.exec(statement).all()
    return results
