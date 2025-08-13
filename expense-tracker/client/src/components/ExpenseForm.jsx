import { useState, useEffect } from 'react';

const ExpenseForm = ({ onSubmit, current }) => {
  const [form, setForm] = useState({ title: '', amount: '', category: '' });

  useEffect(() => {
    if (current) setForm(current);
  }, [current]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit(form);
    setForm({ title: '', amount: '', category: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="form-control mb-2" required />
      <input name="amount" type="number" value={form.amount} onChange={handleChange} placeholder="Amount" className="form-control mb-2" required />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className="form-control mb-2" />
      <button type="submit" className="btn btn-primary">{current ? 'Update' : 'Add'} Expense</button>
    </form>
  );
};

export default ExpenseForm;
