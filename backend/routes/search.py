from fastapi import APIRouter, Depends, Query
from sqlmodel import Session, select, or_
from database import get_session
from models import MentorProfile, User
from typing import List, Optional

router = APIRouter(prefix="/search", tags=["search"])

@router.get("/mentors")
def search_mentors(
    query: Optional[str] = Query(None, description="Search by name, research field, or institution"),
    domain: Optional[str] = Query(None, description="Filter by specific research domain"),
    institution: Optional[str] = Query(None, description="Filter by institution"),
    session: Session = Depends(get_session)
):
    statement = select(MentorProfile).join(User)
    
    if query:
        # Simple keyword search across multiple fields
        # In the future, this will be replaced by Vector Similarity Search
        statement = statement.where(
            or_(
                MentorProfile.research_fields.contains(query),
                MentorProfile.institution.contains(query),
                MentorProfile.designation.contains(query),
                User.email.contains(query) # Assuming email contains name info for now
            )
        )
    
    if domain:
        statement = statement.where(MentorProfile.research_fields.contains(domain))
        
    if institution:
        statement = statement.where(MentorProfile.institution == institution)
        
    results = session.exec(statement).all()
    return results
