
import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
// import './Dashboard.css'; 

const Dashboard = () => {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: '',
    description: '',
    date: '',
  });
  const [editId, setEditId] = useState(null);


  const [weeklyLimit, setWeeklyLimit] = useState(0);   
  const [monthlyLimit, setMonthlyLimit] = useState(0); 

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchExpenses();
  }, [token]);

  // Fetch expenses from backend
  const fetchExpenses = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/expenses', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setExpenses(res.data.expenses);
      setWeeklyLimit(res.data.weeklyLimit);
      setMonthlyLimit(res.data.monthlyLimit);
      
    } catch (error) {
      console.error(error);
      logout();
    }
  };

 
  const getWeeklyTotal = () => {
    const now = new Date();
    const oneWeekAgo = new Date(now);
    oneWeekAgo.setDate(now.getDate() - 7);

    return expenses
      .filter(exp => new Date(exp.date) >= oneWeekAgo)
      .reduce((acc, exp) => acc + Number(exp.amount), 0);
  };

 
  const getMonthlyTotal = () => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return expenses
      .filter(exp => {
        const d = new Date(exp.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      })
      .reduce((acc, exp) => acc + Number(exp.amount), 0);
  };

  const weeklyTotal = getWeeklyTotal();
  const monthlyTotal = getMonthlyTotal();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/expenses/${editId}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post('http://localhost:5000/api/expenses', form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      setForm({ title: '', amount: '', category: '', description: '', date: '' });
      setEditId(null);
      fetchExpenses();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (expense) => {
    setForm({
      title: expense.title || '',
      amount: expense.amount || '',
      category: expense.category || '',
      description: expense.description || '',
      date: expense.date ? expense.date.slice(0, 10) : '',
    });
    setEditId(expense._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/expenses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchExpenses();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="dashboard container py-5">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <h2 className="dashboard-title">Expense Dashboard</h2>
        <div>
          <button className="btn btn-info me-2" onClick={() => navigate('/profile')}>
            Profile
          </button>
          <button className="btn btn-secondary me-2" onClick={() => navigate('/analytics')}>
            View Analytics
          </button>
          <button
            className="btn btn-outline-danger"
            onClick={() => {
              logout();
              navigate('/login');
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Warning messages */}
      <div className="mb-3">
        {weeklyTotal > weeklyLimit && (
          
          <div className="alert alert-warning">
            You have exceeded your weekly limit of ₹{weeklyLimit} (Spent: ₹{weeklyTotal})
          </div>
        )}
        {monthlyTotal > monthlyLimit && (
          <div className="alert alert-danger">
            You have exceeded your monthly limit of ₹{monthlyLimit} (Spent: ₹{monthlyTotal})
          </div>
        )}
      </div>

      {/* Expense Form */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">{editId ? 'Edit Expense' : 'Add Expense'}</h5>
          <form onSubmit={handleSubmit}>
            <div className="row g-3 align-items-end">
              <div className="col-md-3">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="e.g. Groceries"
                  required
                />
              </div>
              <div className="col-md-2">
                <label className="form-label">Amount (₹)</label>
                <input
                  type="number"
                  name="amount"
                  value={form.amount}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="₹0.00"
                  required
                  min="0"
                />
              </div>
              <div className="col-md-2">
                <label className="form-label">Category</label>
                <input
                  type="text"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Food, Bills..."
                />
              </div>
              <div className="col-md-2">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="col-md-2">
                <label className="form-label">Description</label>
                <input
                  type="text"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Optional"
                />
              </div>
              <div className="col-md-1 d-grid">
                <button type="submit" className="btn btn-primary">
                  {editId ? 'Update' : 'Add'}
                </button>
              </div>
              {editId && (
                <div className="col-md-1 d-grid">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setEditId(null);
                      setForm({ title: '', amount: '', category: '', description: '', date: '' });
                    }}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Expense List */}
      <div className="expense-list">
        {expenses.length === 0 ? (
          <div className="alert alert-warning">No expenses found.</div>
        ) : (
          expenses.map((exp) => (
            <div key={exp._id} className="card mb-3 shadow-sm">
              <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="mb-1">{exp.title}</h5>
                  <small className="text-muted">
                     {exp.title} |  ₹{exp.amount} | {exp.category} | {exp.description} |{' '}
                    {exp.date ? new Date(exp.date).toLocaleDateString() : 'No Date'}
                  </small>
                </div>
                <div>
                  <button
                    className="btn btn-sm btn-outline-warning me-2"
        onClick={() => handleEdit(exp)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(exp._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
