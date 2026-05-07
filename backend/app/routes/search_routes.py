from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.config.database import get_db
from app.models.profile import Profile
from typing import Optional

router = APIRouter(prefix='/search', tags=['Search'])

@router.get('/')
def search_profiles(
    keyword: Optional[str] = Query(None),
    institution: Optional[str] = Query(None),
    domain: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(Profile)
    
    if keyword:
        query = query.filter(
            Profile.field_of_study.ilike(f'%{keyword}%') |
            Profile.designation.ilike(f'%{keyword}%') |
            Profile.bio.ilike(f'%{keyword}%')
        )
        
    if institution:
        query = query.filter(Profile.institution.ilike(f'%{institution}%'))
        
    if domain:
        query = query.filter(Profile.field_of_study.ilike(f'%{domain}%'))
        
    return query.all()
