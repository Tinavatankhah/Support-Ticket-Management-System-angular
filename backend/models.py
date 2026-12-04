
from sqlalchemy import Column, Integer, String, Boolean, Text, ForeignKey
from sqlalchemy.orm import relationship

from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, nullable=False, default="")
    username = Column(String, unique=True, nullable=False)
    password = Column(String, nullable=False)
    role = Column(String, nullable=False)

    tickets = relationship(
        "Ticket",
        back_populates="sender",
        cascade="all, delete-orphan"
    )


class Ticket(Base):
    __tablename__ = "tickets"

    id = Column(Integer, primary_key=True, index=True)
    sender_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    status = Column(String, default="open")
    priority = Column(String, default="ordinary")
    is_shown = Column(Boolean, default=True)
    date = Column(String, nullable=False, default="")

    sender = relationship("User", back_populates="tickets")

    response = relationship(
        "TicketResponse",
        back_populates="ticket",
        uselist=False,
        cascade="all, delete-orphan"
    )


class TicketResponse(Base):
    __tablename__ = "ticket_responses"

    id = Column(Integer, primary_key=True, index=True)
    ticket_id = Column(
        Integer,
        ForeignKey("tickets.id"),
        unique=True,
        nullable=False
    )
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    date = Column(String, nullable=False, default="")
    is_seen = Column(Boolean, default=False)

    ticket = relationship("Ticket", back_populates="response")
