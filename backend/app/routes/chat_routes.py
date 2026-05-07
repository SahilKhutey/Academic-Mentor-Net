from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends
from typing import Dict
import json
from sqlalchemy.orm import Session
from app.config.database import get_db
from app.models.message import Message

router = APIRouter(prefix="/chat", tags=["Real-time Chat"])

class ConnectionManager:
    def __init__(self):
        self.active_connections: Dict[int, WebSocket] = {}

    async def connect(self, user_id: int, websocket: WebSocket):
        await websocket.accept()
        self.active_connections[user_id] = websocket

    def disconnect(self, user_id: int):
        if user_id in self.active_connections:
            del self.active_connections[user_id]

    async def send_personal_message(self, message: str, user_id: int):
        if user_id in self.active_connections:
            await self.active_connections[user_id].send_text(message)

manager = ConnectionManager()

@router.websocket("/ws/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: int, db: Session = Depends(get_db)):
    await manager.connect(user_id, websocket)
    try:
        while True:
            data = await websocket.receive_text()
            message_data = json.loads(data)
            
            receiver_id = message_data.get("receiver_id")
            content = message_data.get("message")
            
            # Persist to database
            db_message = Message(
                sender_id=user_id,
                receiver_id=receiver_id,
                message=content
            )
            db.add(db_message)
            db.commit()
            
            # Forward message if receiver is online
            if receiver_id in manager.active_connections:
                await manager.send_personal_message(json.dumps({
                    "sender_id": user_id,
                    "message": content,
                    "timestamp": str(db_message.created_at)
                }), receiver_id)
                
    except WebSocketDisconnect:
        manager.disconnect(user_id)
