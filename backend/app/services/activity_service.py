from sqlalchemy.orm import Session
from app.models.activity import Activity

class ActivityService:
    @staticmethod
    def create_activity(db: Session, user_id: int, type: str, title: str, content: str, link: str = None):
        activity = Activity(
            user_id=user_id,
            type=type,
            title=title,
            content=content,
            link=link
        )
        db.add(activity)
        db.commit()
        db.refresh(activity)
        return activity

    @staticmethod
    def get_feed(db: Session, limit: int = 20):
        return db.query(Activity).order_by(Activity.created_at.desc()).limit(limit).all()
