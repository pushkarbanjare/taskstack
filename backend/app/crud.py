from sqlalchemy.orm import Session
from . import models

# create todo
def create_todo(db: Session, title: str):
    todo = models.Todo(title=title)
    db.add(todo)
    db.commit()
    db.refresh(todo)
    return todo

# get todo
def get_todos(db: Session):
    return db.query(models.Todo).all()

# update todo
def update_todo(db: Session, todo_id: int, title: str):
    todo = db.query(models.Todo).filter(models.Todo.id == todo_id).first()

    if not todo:
        return None
    
    todo.title = title
    db.commit()
    db.refresh(todo)
    return todo

# delete todo
def delete_todo(db: Session, todo_id: int):
    todo = db.query(models.Todo).filter(models.Todo.id == todo_id).first()

    if not todo:
        return None
    
    db.delete(todo)
    db.commit()
    return todo