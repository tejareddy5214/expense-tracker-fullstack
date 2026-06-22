from datetime import datetime

from flask import Flask, jsonify, request
from flask_cors import CORS

from extensions import db
from models import Expense


def create_app():
    app = Flask(__name__)
    CORS(app)

    app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///expenses.db"
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    db.init_app(app)

    with app.app_context():
        db.create_all()

    register_routes(app)
    return app


def register_routes(app):

    @app.get("/api/expenses")
    def get_expenses():
        expenses = Expense.query.order_by(Expense.expense_date.desc()).all()
        return jsonify([e.to_dict() for e in expenses])

    @app.post("/api/expenses")
    def create_expense():
        data = request.get_json() or {}

        description = data.get("description")
        amount = data.get("amount")
        category = data.get("category", "General")
        date_str = data.get("date")

        if not description or amount is None:
            return jsonify({"error": "description and amount are required"}), 400

        try:
            amount = float(amount)
        except (TypeError, ValueError):
            return jsonify({"error": "amount must be a number"}), 400

        expense_date = datetime.strptime(date_str, "%Y-%m-%d").date() if date_str else None

        expense = Expense(
            description=description,
            amount=amount,
            category=category,
            **({"expense_date": expense_date} if expense_date else {}),
        )
        db.session.add(expense)
        db.session.commit()

        return jsonify(expense.to_dict()), 201

    @app.delete("/api/expenses/<int:expense_id>")
    def delete_expense(expense_id):
        expense = Expense.query.get(expense_id)
        if not expense:
            return jsonify({"error": "Expense not found"}), 404
        db.session.delete(expense)
        db.session.commit()
        return "", 204

    @app.get("/api/expenses/summary")
    def expense_summary():
        expenses = Expense.query.all()
        summary = {}
        for e in expenses:
            summary[e.category] = summary.get(e.category, 0) + e.amount
        return jsonify(summary)

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok"})


app = create_app()

if __name__ == "__main__":
    app.run(debug=True, port=5000)
