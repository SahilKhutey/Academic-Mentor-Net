from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.config.database import get_db
from app.models.connection import Connection
from app.schemas.connection_schema import ConnectionSchema
from app.services.connection_service import ConnectionService

router = APIRouter(prefix='/connections', tags=['Connections'])

@router.post('/send')
def send_connection_request(payload: ConnectionSchema, db: Session = Depends(get_db)):
    connection = ConnectionService.send_request(db, payload.sender_id, payload.receiver_id)
    if not connection:
        raise HTTPException(status_code=400, detail='Connection already exists')
    return {'message': 'Connection request sent successfully', 'data': connection}

@router.put('/accept/{connection_id}')
def accept_connection(connection_id: int, db: Session = Depends(get_db)):
    connection = db.query(Connection).filter(Connection.id == connection_id).first()
    if not connection:
        raise HTTPException(status_code=404, detail='Connection not found')
    connection.status = 'accepted'
    db.commit()
    db.refresh(connection)
    return {'message': 'Connection accepted', 'data': connection}

@router.put('/reject/{connection_id}')
def reject_connection(connection_id: int, db: Session = Depends(get_db)):
    connection = db.query(Connection).filter(Connection.id == connection_id).first()
    if not connection:
        raise HTTPException(status_code=404, detail='Connection not found')
    connection.status = 'rejected'
    db.commit()
    db.refresh(connection)
    return {'message': 'Connection rejected', 'data': connection}
