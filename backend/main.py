from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine
from models import Base

from routers import auth, products, cart, orders, payments

# ------------------------
# CREATE DATABASE TABLES
# ------------------------
Base.metadata.create_all(bind=engine)

# ------------------------
# FASTAPI APP
# ------------------------
app = FastAPI()

# ------------------------
# CORS
# ------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------------
# ROUTERS
# ------------------------
app.include_router(auth.router)
app.include_router(products.router)
app.include_router(cart.router)
app.include_router(orders.router)
app.include_router(payments.router)

# ------------------------
# HOME API
# ------------------------
@app.get("/")
def home():
    return {
        "message": "Backend Running Successfully"
    }