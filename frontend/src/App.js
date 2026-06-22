import React, { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import { getExpenses, addExpense, deleteExpense } from "./api";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState("");

  const loadExpenses = async () => {
    try {
      const data = await getExpenses();
      setExpenses(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const handleAdd = async (expense) => {
    try {
      await addExpense(expense);
      await loadExpenses();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteExpense(id);
      await loadExpenses();
    } catch (err) {
      setError(err.message);
    }
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="app-container">
      <h1>Personal Expense Tracker</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ExpenseForm onAdd={handleAdd} />
      <p className="total">Total spent: ₹{total.toFixed(2)}</p>
      <ExpenseList expenses={expenses} onDelete={handleDelete} />
    </div>
  );
}
