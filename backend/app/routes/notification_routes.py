from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.config.database import get_db
from app.services.notification_service import NotificationService

router = APIRouter(prefix="/notifications", tags=["Notifications"])

@router.get("/{user_id}")
def get_notifications(user_id: int, db: Session = Depends(get_db)):
    return NotificationService.get_user_notifications(db, user_id)

@router.put("/read/{notification_id}")
def mark_notification_as_read(notification_id: int, db: Session = Depends(get_db)):
    notification = NotificationService.mark_as_read(db, notification_id)
    if not notification:
        raise HTTPException(status_code=404, detail="Notification not found")
    return {"message": "Notification marked as read"}
