from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from database import get_session
from models import User, MentorProfile, StudentProfile, UserRole
from pydantic import BaseModel
from typing import Optional, List

router = APIRouter(prefix="/profiles", tags=["profiles"])

class MentorProfileUpdate(BaseModel):
    bio: Optional[str] = None
    institution: str
    designation: str
    research_fields: str
    publications: Optional[str] = None

class StudentProfileUpdate(BaseModel):
    interests: str
    goals: Optional[str] = None

@router.post("/mentor", response_model=MentorProfile)
def create_or_update_mentor_profile(
    profile_data: MentorProfileUpdate,
    user_id: int,  # In a real app, this comes from the JWT token
    session: Session = Depends(get_session)
):
    user = session.get(User, user_id)
    if not user or user.role != UserRole.MENTOR:
        raise HTTPException(status_code=403, detail="Only mentors can create mentor profiles")
    
    profile = session.get(MentorProfile, user_id)
    if profile:
        for key, value in profile_data.dict().items():
            setattr(profile, key, value)
    else:
        profile = MentorProfile(user_id=user_id, **profile_data.dict())
        session.add(profile)
    
    session.commit()
    session.refresh(profile)
    return profile

@router.post("/student", response_model=StudentProfile)
def create_or_update_student_profile(
    profile_data: StudentProfileUpdate,
    user_id: int,
    session: Session = Depends(get_session)
):
    user = session.get(User, user_id)
    if not user or user.role != UserRole.STUDENT:
        raise HTTPException(status_code=403, detail="Only students can create student profiles")
    
    profile = session.get(StudentProfile, user_id)
    if profile:
        for key, value in profile_data.dict().items():
            setattr(profile, key, value)
    else:
        profile = StudentProfile(user_id=user_id, **profile_data.dict())
        session.add(profile)
    
    session.commit()
    session.refresh(profile)
    return profile

@router.get("/mentors", response_model=List[MentorProfile])
def list_mentors(session: Session = Depends(get_session)):
    statement = select(MentorProfile)
    results = session.exec(statement).all()
    return results

@router.get("/{user_id}")
def get_profile(user_id: int, session: Session = Depends(get_session)):
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    if user.role == UserRole.MENTOR:
        return {"user": user, "profile": user.mentor_profile}
    else:
        return {"user": user, "profile": user.student_profile}
