from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select, or_
from database import get_session
from models import User, Connection, ConnectionStatus, UserRole
from pydantic import BaseModel
from typing import List
from datetime import datetime

router = APIRouter(prefix="/mentorship", tags=["mentorship"])

class ConnectionRequest(BaseModel):
    mentor_id: int
    student_id: int

@router.post("/request")
def send_mentorship_request(
    request: ConnectionRequest,
    session: Session = Depends(get_session)
):
    # Validate mentor exists and is actually a mentor
    mentor = session.get(User, request.mentor_id)
    if not mentor or mentor.role != UserRole.MENTOR:
        raise HTTPException(status_code=400, detail="Invalid mentor ID")
    
    # Check if request already exists
    statement = select(Connection).where(
        Connection.sender_id == request.student_id,
        Connection.receiver_id == request.mentor_id
    )
    existing = session.exec(statement).first()
    if existing:
        raise HTTPException(status_code=400, detail="Request already sent")
    
    new_connection = Connection(
        sender_id=request.student_id,
        receiver_id=request.mentor_id,
        status=ConnectionStatus.PENDING
    )
    session.add(new_connection)
    session.commit()
    return {"message": "Mentorship request sent successfully"}

@router.post("/respond/{connection_id}")
def respond_to_request(
    connection_id: int,
    status: ConnectionStatus,
    session: Session = Depends(get_session)
):
    connection = session.get(Connection, connection_id)
    if not connection:
        raise HTTPException(status_code=404, detail="Connection request not found")
    
    if status not in [ConnectionStatus.ACCEPTED, ConnectionStatus.REJECTED]:
        raise HTTPException(status_code=400, detail="Invalid status update")
    
    connection.status = status
    session.add(connection)
    session.commit()
    return {"message": f"Request {status.value} successfully"}

@router.get("/connections/{user_id}")
def get_user_connections(user_id: int, session: Session = Depends(get_session)):
    statement = select(Connection).where(
        or_(Connection.sender_id == user_id, Connection.receiver_id == user_id)
    )
    results = session.exec(statement).all()
    return results
