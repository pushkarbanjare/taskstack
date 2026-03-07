from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from .. import crud

router = APIRouter()

@router.post("/todos")
def create_todo(title: str, db: Session = Depends(get_db)):
    return crud.create_todo(db, title)

@router.get("/todos")
def get_todo(db: Session = Depends(get_db)):
    return crud.get_todos(db)

@router.put("/todos/{todo_id}")
def update_todo(todo_id: int, title: str, db: Session = Depends(get_db)):
    return crud.update_todo(db, todo_id, title)

@router.delete("/todos/{todo_id}")
def delete_todo(todo_id: int, db: Session = Depends(get_db)):
    return crud.delete_todo(db, todo_id)