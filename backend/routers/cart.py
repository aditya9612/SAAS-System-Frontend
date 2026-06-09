from fastapi import APIRouter
from database import SessionLocal
from models import Cart

router = APIRouter()

# -------------------
# ADD TO CART (FIXED)
# -------------------
@router.post("/cart/add")
def add_to_cart(user_id: int, product_id: int, quantity: int):
    db = SessionLocal()

    existing = db.query(Cart).filter(
        Cart.user_id == user_id,
        Cart.product_id == product_id
    ).first()

    if existing:
        existing.quantity += quantity
        db.commit()
        return {"message": "Cart Updated"}

    new_item = Cart(
        user_id=user_id,
        product_id=product_id,
        quantity=quantity
    )

    db.add(new_item)
    db.commit()

    return {"message": "Added to Cart"}


# -------------------
# GET CART
# -------------------
@router.get("/cart")
def get_cart():
    db = SessionLocal()
    return db.query(Cart).all()