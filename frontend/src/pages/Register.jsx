import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../utils/api';
import { AuthContext } from '../context/AuthContext';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/register', formData);
      login(res.data.user, res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-8 bg-slate-800 rounded-xl border border-slate-700 text-white shadow-xl">
      <h2 className="text-2xl font-bold mb-6 text-center">Create an Account</h2>
      {error && <div className="bg-rose-500/10 border border-rose-500 text-rose-400 p-3 rounded-lg mb-4 text-sm">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1 text-slate-300">Full Name</label>
          <input
            type="text"
            required
            className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-lg text-white focus:outline-none focus:border-sky-500"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm mb-1 text-slate-300">Email Address</label>
          <input
            type="email"
            required
            className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-lg text-white focus:outline-none focus:border-sky-500"
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm mb-1 text-slate-300">Password</label>
          <input
            type="password"
            required
            className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-lg text-white focus:outline-none focus:border-sky-500"
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
        </div>
        <button type="submit" className="w-full bg-sky-600 hover:bg-sky-500 font-medium py-2.5 rounded-lg transition mt-2">
          Register
        </button>
      </form>
      <p className="text-slate-400 text-sm mt-4 text-center">
        Already have an account? <Link to="/login" className="text-sky-400 hover:underline">Login</Link>
      </p>
    </div>
  );
}