from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import (
    auth_routes, profile_routes, connection_routes, 
    request_routes, chat_routes, notification_routes, 
    search_routes, research_routes, activity_routes, 
    meeting_routes
)

app = FastAPI(
    title='MentorNet API',
    version='1.0.0'
)

# CORS Configuration
origins = ["http://localhost:3000"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

# Include Routers
app.include_router(auth_routes.router)
app.include_router(profile_routes.router)
app.include_router(connection_routes.router)
app.include_router(request_routes.router)
app.include_router(chat_routes.router)
app.include_router(notification_routes.router)
app.include_router(search_routes.router)
app.include_router(research_routes.router)
app.include_router(activity_routes.router)
app.include_router(meeting_routes.router)

@app.get('/')
def health_check():
    return {
        'message': 'MentorNet Backend Running',
        'status': 'healthy'
    }
