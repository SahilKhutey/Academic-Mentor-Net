from typing import List, Optional
from sqlmodel import SQLModel, Field, Relationship
from datetime import datetime
from enum import Enum

class UserRole(str, Enum):
    STUDENT = "student"
    MENTOR = "mentor"
    ADMIN = "admin"

class ConnectionStatus(str, Enum):
    PENDING = "pending"
    ACCEPTED = "accepted"
    REJECTED = "rejected"

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True)
    hashed_password: str
    role: UserRole = Field(default=UserRole.STUDENT)
    is_active: bool = Field(default=True)
    
    mentor_profile: Optional["MentorProfile"] = Relationship(back_populates="user")
    student_profile: Optional["StudentProfile"] = Relationship(back_populates="user")

class MentorProfile(SQLModel, table=True):
    user_id: int = Field(foreign_key="user.id", primary_key=True)
    bio: Optional[str] = None
    institution: str
    designation: str
    research_fields: str  # Comma-separated or JSON string
    publications: Optional[str] = None
    
    user: User = Relationship(back_populates="mentor_profile")

class StudentProfile(SQLModel, table=True):
    user_id: int = Field(foreign_key="user.id", primary_key=True)
    interests: str
    goals: Optional[str] = None
    
    user: User = Relationship(back_populates="student_profile")

class Connection(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    sender_id: int = Field(foreign_key="user.id")
    receiver_id: int = Field(foreign_key="user.id")
    status: ConnectionStatus = Field(default=ConnectionStatus.PENDING)
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Message(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    sender_id: int = Field(foreign_key="user.id")
    receiver_id: int = Field(foreign_key="user.id")
    content: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class SavedProfile(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    saved_user_id: int = Field(foreign_key="user.id")
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ActivityType(str, Enum):
    ACHIEVEMENT = "achievement"
    UPDATE = "update"
    OPPORTUNITY = "opportunity"
    RESEARCH = "research"

class Activity(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    type: ActivityType
    content: str
    title: Optional[str] = None
    link: Optional[str] = None
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class Research(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    mentor_id: int = Field(foreign_key="user.id")
    title: str
    description: str
    link: Optional[str] = None
    published_date: Optional[datetime] = None
