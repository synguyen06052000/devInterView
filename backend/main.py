from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import os
import time
import random
from agora_token_builder import RtcTokenBuilder
from dotenv import load_dotenv

load_dotenv()
app = FastAPI()

# Cấu hình CORS để cho phép frontend gọi API
origins = [
    "http://localhost:5173",  # Port mặc định của Vite
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock Database
fake_users_db = {}

# Pydantic Models
class UserRegister(BaseModel):
    name: str
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    name: str
    email: str

class TokenRequest(BaseModel):
    channel: Optional[str] = None
    uid: Optional[int] = None
    role: Optional[str] = "publisher"
    expire_seconds: Optional[int] = 3600

class TokenResponse(BaseModel):
    appId: str
    token: str
    channel: str
    uid: int
    expireAt: int

class AppConfigResponse(BaseModel):
    appId: str

@app.get("/")
def read_root():
    return {"message": "Hello from FastAPI!"}

@app.get("/api/data")
def get_data():
    return {"data": "Đây là dữ liệu từ Backend", "status": "success"}

@app.post("/api/register", status_code=status.HTTP_201_CREATED)
def register(user: UserRegister):
    if user.email in fake_users_db:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    fake_users_db[user.email] = {
        "name": user.name,
        "email": user.email,
        "password": user.password # In a real app, hash this!
    }
    return {"message": "User registered successfully"}

@app.post("/api/login")
def login(user: UserLogin):
    if user.email not in fake_users_db:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    stored_user = fake_users_db[user.email]
    if user.password != stored_user["password"]:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    return {
        "message": "Login successful",
        "user": {
            "name": stored_user["name"],
            "email": stored_user["email"]
        }
    }

@app.post("/api/agora/token", response_model=TokenResponse)
def generate_agora_token(req: TokenRequest):
    app_id = os.getenv("AGORA_APP_ID")
    app_certificate = os.getenv("AGORA_APP_CERTIFICATE")
    if not app_id or not app_certificate:
        raise HTTPException(status_code=500, detail="Missing AGORA_APP_ID or AGORA_APP_CERTIFICATE")
    channel = req.channel or f"interview-{int(time.time())}-{random.randint(1000, 9999)}"
    uid = req.uid or random.randint(1, 2**31 - 1)
    role = 1 if (req.role or "").lower() == "publisher" else 2
    expire_at = int(time.time()) + (req.expire_seconds or 3600)
    token = RtcTokenBuilder.buildTokenWithUid(app_id, app_certificate, channel, uid, role, expire_at)
    return TokenResponse(appId=app_id, token=token, channel=channel, uid=uid, expireAt=expire_at)

@app.get("/api/agora/config", response_model=AppConfigResponse)
def get_agora_config():
    app_id = os.getenv("AGORA_APP_ID")
    if not app_id:
        raise HTTPException(status_code=500, detail="Missing AGORA_APP_ID")
    return AppConfigResponse(appId=app_id)
