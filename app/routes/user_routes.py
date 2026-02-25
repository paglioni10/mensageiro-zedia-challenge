from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from app.database import models
from app.services import auth

router = APIRouter()

class UserCreate(BaseModel):
    name: str
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

@router.post("/register")
def register_user(user: UserCreate):
    existing_user = models.get_user_by_email(user.email)
    if existing_user:
        raise HTTPException(status_code=400, detail="E-mail já cadastrado")
    
    try:
        hashed_pw = auth.hash_password(user.password)
        models.create_user(user.name, user.email, hashed_pw)
        return {"message": "Usuário criado com sucesso"}
    except Exception as e:
        print(f"DEBUG ERROR: {e}")
        raise HTTPException(status_code=500, detail=f"Erro no banco: {str(e)}")

@router.post("/login")
def login_user(user: UserLogin):
    db_user = models.get_user_by_email(user.email)
    
    if not db_user:
        raise HTTPException(status_code=401, detail="E-mail ou senha incorretos")
    
    if not auth.verify_password(user.password, db_user['password']):
        raise HTTPException(status_code=401, detail="E-mail ou senha incorretos")
    
    token = auth.create_access_token(data={"sub": db_user['email']})
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "name": db_user['name'],
        "email": db_user['email']
    }