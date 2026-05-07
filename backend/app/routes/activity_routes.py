from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.config.database import get_db
from app.services.activity_service import ActivityService

router = APIRouter(prefix='/activities', tags=['Collaboration Feed'])

@router.post('/publish')
def publish_activity(payload: dict, db: Session = Depends(get_db)):
    activity = ActivityService.create_activity(
        db,
        payload['user_id'],
        payload['type'],
        payload['title'],
        payload['content'],
        payload.get('link')
    )
    return {'message': 'Activity published successfully', 'data': activity}

@router.get('/feed')
def get_collaboration_feed(limit: int = 20, db: Session = Depends(get_db)):
    return ActivityService.get_feed(db, limit)
