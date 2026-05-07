from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends
from typing import List, Dict
import json
from datetime import datetime

router = APIRouter(prefix="/chat", tags=["chat"])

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

    async def broadcast(self, message: str):
        for connection in self.active_connections.values():
            await connection.send_text(message)

manager = ConnectionManager()

@router.websocket("/ws/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: int):
    await manager.connect(user_id, websocket)
    try:
        while True:
            data = await websocket.receive_text()
            message_data = json.loads(data)
            
            # Simple message forwarding
            receiver_id = message_data.get("receiver_id")
            content = message_data.get("content")
            
            payload = {
                "sender_id": user_id,
                "content": content,
                "timestamp": datetime.now().isoformat()
            }
            
            if receiver_id in manager.active_connections:
                await manager.send_personal_message(json.dumps(payload), receiver_id)
            else:
                # In a real app, save to DB and notify via push
                pass
                
    except WebSocketDisconnect:
        manager.disconnect(user_id)
