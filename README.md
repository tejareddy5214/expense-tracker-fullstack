# Personal Expense Tracker (Full-Stack)

A simple full-stack expense tracker with a **Flask** REST API backend and a **React** frontend, backed by **SQLite**.

## Features

- Add expenses with description, amount, category, and date
- View all expenses in a table, sorted by most recent
- Delete an expense
- Running total of all expenses
- Category-wise spending summary endpoint

## Tech Stack

**Backend:** Python, Flask, Flask-SQLAlchemy, Flask-CORS, SQLite
**Frontend:** React, JavaScript (Fetch API), CSS

## Project Structure

```
backend/
├── app.py            # Flask app + REST routes
├── models.py          # Expense SQLAlchemy model
├── extensions.py       # SQLAlchemy instance
└── requirements.txt

frontend/
├── public/index.html
└── src/
    ├── App.js
    ├── api.js                 # fetch wrappers for the backend API
    └── components/
        ├── ExpenseForm.js
        └── ExpenseList.js
```

## Running Locally

**Backend** (Python 3.10+):

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

API runs on `http://localhost:5000`.

**Frontend** (Node 18+):

```bash
cd frontend
npm install
npm start
```

App runs on `http://localhost:3000` and talks to the backend at `http://localhost:5000/api` by default (override with a `REACT_APP_API_URL` env var).

## API Endpoints

| Method | Endpoint                   | Description                          |
|--------|------------------------------|---------------------------------------|
| GET    | `/api/expenses`               | List all expenses                     |
| POST   | `/api/expenses`               | Create an expense                      |
| DELETE | `/api/expenses/<id>`          | Delete an expense                      |
| GET    | `/api/expenses/summary`       | Total spend grouped by category        |
| GET    | `/api/health`                 | Health check                           |

## Notes

This is a portfolio/learning project built to demonstrate full-stack basics: a Python REST API, React state management with hooks, and wiring a frontend to a backend over HTTP.
