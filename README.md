# 📝 Fullstack Todo List

A full stack todo application built with React, Express and PostgreSQL. Todos are persisted in a PostgreSQL database so they survive page refreshes.

## 🛠 Tech Stack

- **Frontend** - React (Vite), Axios
- **Backend** - Node.js, Express
- **Database** - PostgreSQL

## ✨ Features

- Add todos
- Delete todos
- Todos persisted in PostgreSQL
- Data loads on page refresh

## 📁 Project Structure

```
fullstack-todo-list/
├── client/       # React frontend (Vite)
└── server/       # Express backend
```

## 🗄 Database Setup

Run this in PostgreSQL to create the table:

```sql
CREATE TABLE todo (
  id SERIAL PRIMARY KEY,
  content TEXT
);
```

## 🚀 Getting Started

**1. Clone the repo**
```bash
git clone https://github.com/aadityabhansali02-eng/FULLSTACK-TODO-LIST.git
```

**2. Setup backend**
```bash
cd server
npm install
```

Create a `.env` file in `server/`:
```
DATABASE_URL=postgres://username:password@localhost:5432/yourdb
```

Then run:
```bash
node index.js
```

**3. Setup frontend**
```bash
cd client
npm install
npm run dev
```

## 📡 API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | / | Fetch all todos |
| POST | /insert | Add a new todo |
| DELETE | /delete/:id | Delete a todo by id |
