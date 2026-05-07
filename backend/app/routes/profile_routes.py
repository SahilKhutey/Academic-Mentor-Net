from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.config.database import get_db
from app.models.profile import Profile
from app.schemas.profile_schema import CreateProfileSchema, UpdateProfileSchema
from app.services.profile_service import ProfileService

router = APIRouter(prefix='/profiles', tags=['Profiles'])

@router.post('/create')
def create_profile(payload: CreateProfileSchema, db: Session = Depends(get_db)):
    profile = ProfileService.create_profile(db, payload)
    return {'message': 'Profile created successfully', 'data': profile}

@router.get('/')
def get_all_profiles(db: Session = Depends(get_db)):
    return db.query(Profile).all()

@router.get('/{profile_id}')
def get_single_profile(profile_id: int, db: Session = Depends(get_db)):
    profile = db.query(Profile).filter(Profile.id == profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail='Profile not found')
    return profile

@router.put('/{profile_id}')
def update_profile(profile_id: int, payload: UpdateProfileSchema, db: Session = Depends(get_db)):
    profile = db.query(Profile).filter(Profile.id == profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail='Profile not found')
    update_data = payload.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(profile, key, value)
    db.commit()
    db.refresh(profile)
    return {'message': 'Profile updated successfully', 'data': profile}
