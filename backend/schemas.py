
from pydantic import BaseModel, ConfigDict
from typing import Optional


def to_camel(string: str) -> str:
    first, *rest = string.split("_")
    return first + "".join(word.capitalize() for word in rest)


class APIModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        from_attributes=True
    )


# Users
class UserCreate(APIModel):
    full_name: str
    username: str
    password: str
    role: str


class UserUpdate(APIModel):
    full_name: Optional[str] = None
    username: Optional[str] = None
    password: Optional[str] = None
    role: Optional[str] = None


class UserOut(APIModel):
    id: int
    full_name: str
    username: str
    password: str
    role: str


class LoginUserOut(APIModel):
    id: int
    full_name: str
    username: str
    role: str


# Tickets
class TicketCreate(APIModel):
    sender_username: str
    title: str
    description: str
    status: str = "open"
    priority: str = "ordinary"
    is_shown: bool = True
    date: str

class ResponseUpdate(APIModel):
    title: Optional[str] = None
    description: Optional[str] = None
    date: Optional[str] = None
    is_seen: Optional[bool] = None
    
class TicketUpdate(APIModel):
    sender_username: Optional[str] = None
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    is_shown: Optional[bool] = None
    date: Optional[str] = None
    response: Optional[ResponseUpdate] = None


# Responses
class ResponseCreate(APIModel):
    title: str
    description: str
    date: str





class ResponseOut(APIModel):
    id: int
    title: str
    description: str
    date: str
    is_seen: bool


# Ticket output
class TicketOut(APIModel):
    id: int
    sender_username: str
    sender_full_name: str
    title: str
    description: str
    status: str
    priority: str
    is_shown: bool
    date: str
    response: Optional[ResponseOut] = None

# ---------------- LOGIN ----------------

class LoginRequest(APIModel):
    username: str
    password: str


# class LoginUserOut(APIModel):
#     id: int
#     username: str
#     role: str


class TokenResponse(APIModel):
    access_token: str
    token_type: str
    user: LoginUserOut