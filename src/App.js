import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const titleInputRef = useRef(null);

  // Simulate fetching initial data from a mock API
  useEffect(() => {
    const mockApiData = [
      { id: 1, title: "Groceries", amount: 450, category: "Food" },
      { id: 2, title: "Bus Ticket", amount: 30, category: "Travel" },
      { id: 3, title: "Electricity Bill", amount: 800, category: "Bills" },
    ];

    setTimeout(() => {
      setExpenses(mockApiData);
    }, 500);

    titleInputRef.current.focus();
  }, []);

  const handleAddExpense = useCallback(() => {
    if (title.trim() === "" || amount.trim() === "") return;

    const newExpense = {
      id: Date.now(),
      title: title,
      amount: parseFloat(amount),
      category: category,
    };

    setExpenses((prevExpenses) => [newExpense, ...prevExpenses]);
    setTitle("");
    setAmount("");
    titleInputRef.current.focus();
  }, [title, amount, category]);

  const handleDeleteExpense = useCallback((id) => {
    setExpenses((prevExpenses) =>
      prevExpenses.filter((expense) => expense.id !== id)
    );
  }, []);

  const totalAmount = useMemo(() => {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [expenses]);

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAddExpense();
    }
  };

  return (
    <div className="app">
      <h1>Expense Tracker</h1>

      <div className="total-card">
        <p>Total Expenses</p>
        <h2>₹{totalAmount.toFixed(2)}</h2>
      </div>

      <div className="input-area">
        <input
          ref={titleInputRef}
          type="text"
          placeholder="Expense title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Bills">Bills</option>
          <option value="Shopping">Shopping</option>
          <option value="Other">Other</option>
        </select>
        <button onClick={handleAddExpense}>Add</button>
      </div>

      <div className="expense-list">
        {expenses.length === 0 && (
          <p className="empty">No expenses yet. Add one above!</p>
        )}

        {expenses.map((expense) => (
          <div className="expense-card" key={expense.id}>
            <div className="expense-info">
              <p className="expense-title">{expense.title}</p>
              <span className="expense-category">{expense.category}</span>
            </div>
            <div className="expense-right">
              <p className="expense-amount">₹{expense.amount.toFixed(2)}</p>
              <button
                className="delete-btn"
                onClick={() => handleDeleteExpense(expense.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;