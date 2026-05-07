from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime
from sqlalchemy.sql import func
from app.config.database import Base

class Meeting(Base):
    __tablename__ = 'meetings'

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey('users.id'))
    mentor_id = Column(Integer, ForeignKey('users.id'))
    title = Column(String)
    description = Column(Text, nullable=True)
    meeting_date = Column(DateTime)
    status = Column(String, default='pending') # pending, accepted, rejected, completed
    created_at = Column(DateTime(timezone=True), server_default=func.now())
