from fastapi import FastAPI
from .database import engine
from . import models
from .routes import todos

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(todos.router)

@app.get("/")
def read_root():
    return {"message":"TaskStack API is running"}