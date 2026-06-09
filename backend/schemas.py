from pydantic import BaseModel

# ------------------------
# USER SCHEMAS
# ------------------------
class UserCreate(BaseModel):
    name: str
    email: str
    password: str


class UserLogin(BaseModel):
    email: str
    password: str


# ------------------------
# PRODUCT SCHEMAS
# ------------------------
class ProductCreate(BaseModel):
    name: str
    description: str
    price: float
    stock: int


class ProductSchema(BaseModel):
    id: int
    name: str
    description: str
    price: float
    stock: int





     


     
    class Config:
        from_attributes = True