from fastapi import APIRouter, HTTPException
from database import SessionLocal
from models import Product
from schemas import ProductCreate, ProductSchema

router = APIRouter()

# ------------------------
# GET ALL PRODUCTS
# ------------------------
@router.get("/products", response_model=list[ProductSchema])
def get_products():
    db = SessionLocal()
    products = db.query(Product).all()
    return products


# ------------------------
# ADD PRODUCT
# ------------------------
@router.post("/products/add")
def add_product(product: ProductCreate):
    db = SessionLocal()

    new_product = Product(
        name=product.name,
        description=product.description,
        price=product.price,
        stock=product.stock
    )

    db.add(new_product)
    db.commit()

    return {"message": "Product Added Successfully"}


# ------------------------
# UPDATE PRODUCT
# ------------------------
@router.put("/products/update/{id}")
def update_product(id: int, product: ProductCreate):
    db = SessionLocal()

    db_product = db.query(Product).filter(
        Product.id == id
    ).first()

    if not db_product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    db_product.name = product.name
    db_product.description = product.description
    db_product.price = product.price
    db_product.stock = product.stock

    db.commit()

    return {"message": "Product Updated Successfully"}


# ------------------------
# DELETE PRODUCT
# ------------------------
@router.delete("/products/delete/{id}")
def delete_product(id: int):
    db = SessionLocal()

    db_product = db.query(Product).filter(
        Product.id == id
    ).first()

    if not db_product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    db.delete(db_product)
    db.commit()

    return {"message": "Product Deleted Successfully"}