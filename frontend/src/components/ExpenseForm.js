import React, { useState } from "react";

export default function ExpenseForm({ onAdd }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("General");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description || !amount) return;

    await onAdd({ description, amount: parseFloat(amount), category });

    setDescription("");
    setAmount("");
    setCategory("General");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ flex: 2, padding: "8px" }}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ flex: 1, padding: "8px" }}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: "8px" }}>
        <option>General</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Bills</option>
        <option>Shopping</option>
      </select>
      <button type="submit" style={{ padding: "8px 16px" }}>
        Add
      </button>
    </form>
  );
}
