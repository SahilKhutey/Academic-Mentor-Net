from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.config.database import get_db
from app.services.research_service import ResearchService

router = APIRouter(prefix='/research', tags=['Research Showcase'])

@router.post('/add')
def add_research_work(payload: dict, db: Session = Depends(get_db)):
    research = ResearchService.add_research(
        db, 
        payload['user_id'], 
        payload['title'], 
        payload['description'], 
        payload.get('link'), 
        payload.get('year')
    )
    return {'message': 'Research added successfully', 'data': research}

@router.get('/user/{user_id}')
def get_user_publications(user_id: int, db: Session = Depends(get_db)):
    return ResearchService.get_user_research(db, user_id)
