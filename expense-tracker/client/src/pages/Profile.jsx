import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import Navbar from '../components/Navbar';

const Profile = () => {
    const { token } = useContext(AuthContext);

    const [weeklyLimit, setWeeklyLimit] = useState(0);
    const [monthlyLimit, setMonthlyLimit] = useState(0);
    const [user, setUser] = useState({ name: "", email: "" });

useEffect(() => {
    if (!token) return;

    axios.get('http://localhost:5000/api/user/profile', {
        headers: { Authorization: `Bearer ${token}` },
    })
        .then(res => {
            const { name, email, weeklyLimit, monthlyLimit } = res.data;
            setUser({ name:name, email:email });
           
            console.log(email)
            setWeeklyLimit(weeklyLimit);
            setMonthlyLimit(monthlyLimit);
        })
        .catch(err => {
            console.error('Failed to load user profile:', err);
        });
}, [token]);

console.log(weeklyLimit);
const handleSave = () => {
    axios.put(
        'http://localhost:5000/api/user/limits',
        { weeklyLimit, monthlyLimit },
        { headers: { Authorization: `Bearer ${token}` } }
    ).then(res => {
  if (res.data.user) {
    const updatedUser = res.data.user;
    setWeeklyLimit(updatedUser.weeklyLimit);
    setMonthlyLimit(updatedUser.monthlyLimit);
    alert('Limits saved successfully!');
  } else {
    console.error('No user returned from backend:', res.data);
    alert('Error saving limits.');
  }
})

};

    return (
        <div className="container py-5">
            <Navbar />

            <div className="card p-4 shadow-sm mb-4">
                <h5>User Information</h5>
                <p><strong>Name:</strong> {user.name || 'N/A'}</p>
        <p><strong>Email:</strong> {user.email || 'N/A'}</p>
            </div>

            <div className="card p-4 shadow-sm">
                <h5>Expense Limits</h5>

                <div className="mb-3">
                    <label className="form-label">Weekly Limit (₹)</label>
                    <input
                        type="number"
                        className="form-control"
                        value={weeklyLimit}
                        onChange={e => setWeeklyLimit(Number(e.target.value))}
                        min={0}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Monthly Limit (₹)</label>
                    <input
                        type="number"
                        className="form-control"
                        value={monthlyLimit}
                        onChange={e => setMonthlyLimit(Number(e.target.value))}
                        min={0}
                    />
                </div>

                <button className="btn btn-primary" onClick={handleSave}>
                    Save Limits
                </button>
            </div>
        </div>
    );
};

export default Profile;
