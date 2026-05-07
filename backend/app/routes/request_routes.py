from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.config.database import get_db
from app.models.request import Request
from app.schemas.request_schema import CreateRequestSchema
from app.services.request_service import RequestService

router = APIRouter(prefix='/requests', tags=['Requests'])

@router.post('/create')
def create_request(payload: CreateRequestSchema, db: Session = Depends(get_db)):
    request = RequestService.create_request(db, payload)
    return {'message': 'Request created successfully', 'data': request}

@router.get('/user/{user_id}')
def get_user_requests(user_id: int, db: Session = Depends(get_db)):
    return db.query(Request).filter(Request.receiver_id == user_id).all()

@router.put('/accept/{request_id}')
def accept_request(request_id: int, db: Session = Depends(get_db)):
    request = db.query(Request).filter(Request.id == request_id).first()
    if not request:
        raise HTTPException(status_code=404, detail='Request not found')
    request.status = 'accepted'
    db.commit()
    db.refresh(request)
    return {'message': 'Request accepted', 'data': request}
