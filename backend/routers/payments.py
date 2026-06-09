from fastapi import APIRouter
from database import SessionLocal
from models import Payment

router = APIRouter()

@router.post("/payments/create")
def create_payment(order_id: int, amount: float):
    db = SessionLocal()

    payment = Payment(
        order_id=order_id,
        amount=amount,
        status="Success"
    )

    db.add(payment)
    db.commit()

    return {
        "message": "Payment Successful"
    }