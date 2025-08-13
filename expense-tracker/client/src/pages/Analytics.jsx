// src/pages/Analytics.jsx
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import Navbar from '../components/Navbar';

const Analytics = () => {
  const { token } = useContext(AuthContext);
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    if (!token) return;

    axios
      .get('http://localhost:5000/api/expenses', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(res => setExpenses(res.data.expenses))
      .catch(err => console.error(err));
  }, [token]);

  // Example: Calculate total expenses by category
  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + Number(exp.amount);
    return acc;
  }, {});

  return (
    <div className="container py-5">
      <Navbar/>
      <h2>Expense Analytics</h2>
      {expenses.length === 0 ? (
        <p>No expenses to analyze.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Total Spent (₹)</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(categoryTotals).map(([category, total]) => (
              <tr key={category}>
                <td>{category || 'Uncategorized'}</td>
                <td>{total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Analytics;
