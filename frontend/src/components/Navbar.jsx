import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FileText, LogOut, LayoutDashboard, UploadCloud } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-900 border-b border-slate-800 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-sky-400">
        <FileText className="w-6 h-6" />
        <span>ResumeAI</span>
      </Link>
      {user ? (
        <div className="flex items-center space-x-6">
          <Link to="/dashboard" className="flex items-center space-x-1 hover:text-sky-400 transition">
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </Link>
          <Link to="/upload" className="flex items-center space-x-1 hover:text-sky-400 transition">
            <UploadCloud className="w-4 h-4" />
            <span>Analyze Resume</span>
          </Link>
          <button onClick={handleLogout} className="flex items-center space-x-1 bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-lg text-sm transition">
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      ) : (
        <div className="space-x-4">
          <Link to="/login" className="hover:text-sky-400 transition">Login</Link>
          <Link to="/register" className="bg-sky-600 hover:bg-sky-500 px-4 py-2 rounded-lg transition">Register</Link>
        </div>
      )}
    </nav>
  );
}