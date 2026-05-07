from sqlalchemy.orm import Session
from app.models.meeting import Meeting
from datetime import datetime

class MeetingService:
    @staticmethod
    def schedule_meeting(db: Session, student_id: int, mentor_id: int, title: str, date: datetime, description: str = None):
        meeting = Meeting(
            student_id=student_id,
            mentor_id=mentor_id,
            title=title,
            meeting_date=date,
            description=description
        )
        db.add(meeting)
        db.commit()
        db.refresh(meeting)
        return meeting

    @staticmethod
    def get_user_meetings(db: Session, user_id: int, role: str):
        if role == 'mentor':
            return db.query(Meeting).filter(Meeting.mentor_id == user_id).all()
        return db.query(Meeting).filter(Meeting.student_id == user_id).all()

    @staticmethod
    def update_meeting_status(db: Session, meeting_id: int, status: str):
        meeting = db.query(Meeting).filter(Meeting.id == meeting_id).first()
        if meeting:
            meeting.status = status
            db.commit()
            db.refresh(meeting)
        return meeting
