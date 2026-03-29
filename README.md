# TaskStack

TaskStack is a minimal full-stack todo application built with:

- FastAPI
- Next.js
- PostgreSQL (Neon)

## Features

- Create tasks
- Edit tasks inline
- Delete tasks
- Persistent database storage
- Dark UI

## Architecture

Next.js → FastAPI → PostgreSQL

## Running Locally

Backend:
uvicorn app.main:app --reload

Frontend:
npm run dev
