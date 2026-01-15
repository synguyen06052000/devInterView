from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional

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
