from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.config.database import get_db
from app.models.user import User
from app.schemas.auth_schema import RegisterSchema, LoginSchema
from app.config.security import hash_password, verify_password
from app.utils.jwt_handler import create_access_token

router = APIRouter(prefix='/auth', tags=['Authentication'])

@router.post('/register')
def register_user(payload: RegisterSchema, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.email == payload.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail='Email already exists')
    user = User(
        full_name=payload.full_name,
        email=payload.email,
        password=hash_password(payload.password),
        role=payload.role
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return {'message': 'User registered successfully', 'user_id': user.id}

@router.post('/login')
def login_user(payload: LoginSchema, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user:
        raise HTTPException(status_code=404, detail='User not found')
    if not verify_password(payload.password, user.password):
        raise HTTPException(status_code=401, detail='Invalid password')
    token = create_access_token({
        'sub': user.email,
        'user_id': user.id,
        'role': user.role
    })
    return {'access_token': token, 'token_type': 'bearer'}
