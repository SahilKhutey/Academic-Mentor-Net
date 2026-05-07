from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.config.database import get_db
from app.services.meeting_service import MeetingService
from datetime import datetime

router = APIRouter(prefix='/meetings', tags=['Meeting Scheduler'])

@router.post('/schedule')
def schedule_meeting(payload: dict, db: Session = Depends(get_db)):
    # Convert string date to datetime object
    meeting_date = datetime.fromisoformat(payload['date'])
    meeting = MeetingService.schedule_meeting(
        db, 
        payload['student_id'], 
        payload['mentor_id'], 
        payload['title'], 
        meeting_date, 
        payload.get('description')
    )
    return {'message': 'Meeting scheduled successfully', 'data': meeting}

@router.get('/user/{user_id}')
def get_my_meetings(user_id: int, role: str, db: Session = Depends(get_db)):
    return MeetingService.get_user_meetings(db, user_id, role)

@router.put('/status/{meeting_id}')
def update_status(meeting_id: int, status: str, db: Session = Depends(get_db)):
    meeting = MeetingService.update_meeting_status(db, meeting_id, status)
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    return {'message': f'Meeting {status}', 'data': meeting}
