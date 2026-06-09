from fastapi import APIRouter, HTTPException
from database import SessionLocal
from models import Order

router = APIRouter()

# ------------------------
# CREATE ORDER
# ------------------------
@router.post("/orders/create")
def create_order(user_id: int, total_amount: float):
    db = SessionLocal()

    new_order = Order(
        user_id=user_id,
        total_amount=total_amount,
        status="Pending"
    )

    db.add(new_order)
    db.commit()

    return {
        "message": "Order Created Successfully"
    }


# ------------------------
# GET ALL ORDERS
# ------------------------
@router.get("/orders")
def get_orders():
    db = SessionLocal()

    orders = db.query(Order).all()

    return orders


# ------------------------
# UPDATE ORDER STATUS
# ------------------------
@router.put("/orders/update-status/{id}")
def update_order_status(id: int, status: str):
    db = SessionLocal()

    order = db.query(Order).filter(
        Order.id == id
    ).first()

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    order.status = status
    db.commit()

    return {
        "message": "Order Status Updated Successfully"
    }