from pydantic import BaseModel
from datetime import datetime

class TodoCreate(BaseModel):
    title: str

class TodoUpdate(BaseModel):
    title: str

class TodoResponse(BaseModel):
    id: int
    title: str
    completed: bool
    created_at: datetime

    # Objects to JSON conversion
    class Config:
        from_attributes = True