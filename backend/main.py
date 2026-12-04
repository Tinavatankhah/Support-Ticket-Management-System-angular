
from auth import create_access_token, get_current_user
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session, joinedload

import models
import schemas
from database import Base, engine, get_db

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Support Ticket API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Support Ticket API is running"}


# ---------------- LOGIN ----------------

@app.post("/login", response_model=schemas.TokenResponse)
def login(data: schemas.LoginRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(
        models.User.username == data.username
    ).first()

    if not user or user.password != data.password:
        raise HTTPException(
            status_code=401,
            detail="Incorrect username or password"
        )

    token = create_access_token(user.id)

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": user
    }


# ---------------- HELPERS ----------------

def ticket_query(db: Session):
    return db.query(models.Ticket).options(
        joinedload(models.Ticket.sender),
        joinedload(models.Ticket.response)
    )


def ticket_output(ticket):
    return {
        "id": ticket.id,
        "sender_username": ticket.sender.username,
        "sender_full_name": ticket.sender.full_name,
        "title": ticket.title,
        "description": ticket.description,
        "status": ticket.status,
        "priority": ticket.priority,
        "is_shown": ticket.is_shown,
        "date": ticket.date,
        "response": ticket.response
    }


# ---------------- USERS ----------------

@app.get(
    "/users",
    response_model=list[schemas.LoginUserOut],
    dependencies=[Depends(get_current_user)]
)
def get_users(db: Session = Depends(get_db)):
    return db.query(models.User).all()


@app.get(
    "/users/{user_id}",
    response_model=schemas.LoginUserOut,
    dependencies=[Depends(get_current_user)]
)
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(
        models.User.id == user_id
    ).first()

    if not user:
        raise HTTPException(404, "User not found")

    return user


@app.post(
    "/users",
    response_model=schemas.LoginUserOut,
    dependencies=[Depends(get_current_user)]
)
def create_user(data: schemas.UserCreate, db: Session = Depends(get_db)):
    exists = db.query(models.User).filter(
        models.User.username == data.username
    ).first()

    if exists:
        raise HTTPException(400, "Username already exists")

    user = models.User(**data.model_dump())

    db.add(user)
    db.commit()
    db.refresh(user)

    return user


@app.delete(
    "/users/{user_id}",
    dependencies=[Depends(get_current_user)]
)
def delete_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(
        models.User.id == user_id
    ).first()

    if not user:
        raise HTTPException(404, "User not found")

    db.delete(user)
    db.commit()

    return {"message": "User deleted successfully"}


# ---------------- TICKETS ----------------

# Get all tickets or filter by sender username
@app.get(
    "/tickets",
    response_model=list[schemas.TicketOut],
    dependencies=[Depends(get_current_user)]
)
def get_tickets(
    sender_username: str = None,
    db: Session = Depends(get_db)
):
    query = ticket_query(db)

    if sender_username:
        query = query.join(models.User).filter(
            models.User.username == sender_username
        )

    tickets = query.order_by(
        models.Ticket.id.desc()
    ).all()

    return [ticket_output(ticket) for ticket in tickets]


@app.get(
    "/tickets/{ticket_id}",
    response_model=schemas.TicketOut,
    dependencies=[Depends(get_current_user)]
)
def get_ticket(ticket_id: int, db: Session = Depends(get_db)):
    ticket = ticket_query(db).filter(
        models.Ticket.id == ticket_id
    ).first()

    if not ticket:
        raise HTTPException(404, "Ticket not found")

    return ticket_output(ticket)


@app.post(
    "/tickets",
    response_model=schemas.TicketOut,
    dependencies=[Depends(get_current_user)]
)
def create_ticket(
    data: schemas.TicketCreate,
    db: Session = Depends(get_db)
):
    user = db.query(models.User).filter(
        models.User.username == data.sender_username
    ).first()

    if not user:
        raise HTTPException(404, "Sender user not found")

    ticket = models.Ticket(
        sender_id=user.id,
        title=data.title,
        description=data.description,
        status=data.status,
        priority=data.priority,
        is_shown=data.is_shown,
        date=data.date
    )

    db.add(ticket)
    db.commit()

    ticket = ticket_query(db).filter(
        models.Ticket.id == ticket.id
    ).first()

    return ticket_output(ticket)


@app.put(
    "/tickets/{ticket_id}",
    response_model=schemas.TicketOut,
    dependencies=[Depends(get_current_user)]
)

def update_ticket(
    ticket_id: int,
    data: schemas.TicketUpdate,
    db: Session = Depends(get_db)
):
    ticket = ticket_query(db).filter(
        models.Ticket.id == ticket_id
    ).first()

    if not ticket:
        raise HTTPException(404, "Ticket not found")

    updates = data.model_dump(
        exclude_unset=True,
        exclude={"response"}
    )

    # Update sender
    if "sender_username" in updates:
        username = updates.pop("sender_username")

        user = db.query(models.User).filter(
            models.User.username == username
        ).first()

        if not user:
            raise HTTPException(404, "Sender user not found")

        ticket.sender_id = user.id

    # Update ticket fields
    for field, value in updates.items():
        setattr(ticket, field, value)

    existing_response = db.query(
        models.TicketResponse
    ).filter(
        models.TicketResponse.ticket_id == ticket_id
    ).first()

    # OPEN: Delete response and do not create another one
    if data.status == "open":
        if existing_response:
            db.delete(existing_response)

    # Other statuses: Add or update response if provided
    elif data.response is not None:

        response_data = data.response.model_dump(
            exclude_unset=True,
            exclude_none=True
        )

        if existing_response:
            for field, value in response_data.items():
                setattr(existing_response, field, value)

        else:
            new_response = models.TicketResponse(
                ticket_id=ticket_id,
                title=response_data.get("title", ""),
                description=response_data.get("description", ""),
                date=response_data.get("date", ""),
                is_seen=response_data.get("is_seen", False)
            )

            db.add(new_response)

    db.commit()

    ticket = ticket_query(db).filter(
        models.Ticket.id == ticket_id
    ).first()

    return ticket_output(ticket)


@app.delete(
    "/tickets/{ticket_id}",
    dependencies=[Depends(get_current_user)]
)
def delete_ticket(ticket_id: int, db: Session = Depends(get_db)):
    ticket = db.query(models.Ticket).filter(
        models.Ticket.id == ticket_id
    ).first()

    if not ticket:
        raise HTTPException(404, "Ticket not found")

    db.delete(ticket)
    db.commit()

    return {"message": "Ticket deleted successfully"}


# ---------------- RESPONSES ----------------

@app.get(
    "/responses",
    response_model=list[schemas.ResponseOut],
    dependencies=[Depends(get_current_user)]
)
def get_responses(db: Session = Depends(get_db)):
    return db.query(models.TicketResponse).all()


@app.get(
    "/tickets/{ticket_id}/response",
    response_model=schemas.ResponseOut,
    dependencies=[Depends(get_current_user)]
)
def get_response(ticket_id: int, db: Session = Depends(get_db)):
    response = db.query(models.TicketResponse).filter(
        models.TicketResponse.ticket_id == ticket_id
    ).first()

    if not response:
        raise HTTPException(404, "Response not found")

    return response


@app.post(
    "/tickets/{ticket_id}/response",
    response_model=schemas.ResponseOut,
    dependencies=[Depends(get_current_user)]
)
def create_response(
    ticket_id: int,
    data: schemas.ResponseCreate,
    db: Session = Depends(get_db)
):
    ticket = db.query(models.Ticket).filter(
        models.Ticket.id == ticket_id
    ).first()

    if not ticket:
        raise HTTPException(404, "Ticket not found")

    if ticket.response:
        raise HTTPException(400, "This ticket already has a response")

    response = models.TicketResponse(
        ticket_id=ticket_id,
        title=data.title,
        description=data.description,
        date=data.date,
        is_seen=False
    )

    db.add(response)
    db.commit()
    db.refresh(response)

    return response


@app.put(
    "/tickets/{ticket_id}/response",
    response_model=schemas.ResponseOut,
    dependencies=[Depends(get_current_user)]
)
def update_response(
    ticket_id: int,
    data: schemas.ResponseUpdate,
    db: Session = Depends(get_db)
):
    response = db.query(models.TicketResponse).filter(
        models.TicketResponse.ticket_id == ticket_id
    ).first()

    if not response:
        raise HTTPException(404, "Response not found")

    updates = data.model_dump(exclude_unset=True)

    for field, value in updates.items():
        setattr(response, field, value)

    db.commit()
    db.refresh(response)

    return response


@app.delete(
    "/tickets/{ticket_id}/response",
    dependencies=[Depends(get_current_user)]
)
def delete_response(ticket_id: int, db: Session = Depends(get_db)):
    response = db.query(models.TicketResponse).filter(
        models.TicketResponse.ticket_id == ticket_id
    ).first()

    if not response:
        raise HTTPException(404, "Response not found")

    db.delete(response)
    db.commit()

    return {"message": "Response deleted successfully"}
