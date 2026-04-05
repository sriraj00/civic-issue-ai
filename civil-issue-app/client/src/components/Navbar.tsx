import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-white/90 backdrop-blur-sm shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <Link to="/" className="text-2xl font-extrabold text-slate-900 hover:text-blue-600 transition">
          CivicPulse
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/" className="text-slate-600 hover:text-blue-600 font-medium transition">Home</Link>
          <Link to="/report" className="text-slate-600 hover:text-blue-600 font-medium transition">Report</Link>
          <Link to="/dashboard" className="text-slate-600 hover:text-blue-600 font-medium transition">Dashboard</Link>
          <Link to="/admin" className="text-slate-600 hover:text-blue-600 font-medium transition">Admin</Link>
          {!token ? (
            <Link to="/login" className="ml-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow-sm transition">
              Login
            </Link>
          ) : (
            <button onClick={handleLogout} className="ml-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl shadow-sm transition">
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;