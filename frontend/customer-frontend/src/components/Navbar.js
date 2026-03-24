import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [q, setQ] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  const totalItems = cart?.total_items || 0;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand">🛍 TechShop</NavLink>

        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Tìm kiếm laptop, điện thoại..."
          />
          <button type="submit">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
            </svg>
          </button>
        </form>

        <div className="navbar-links">
          <NavLink to="/laptops" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            💻 Laptop
          </NavLink>
          <NavLink to="/mobiles" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            📱 Mobile
          </NavLink>

          {user ? (
            <>
              <NavLink to="/cart" className={({ isActive }) => `nav-link cart-btn${isActive ? ' active' : ''}`}>
                🛒
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </NavLink>
              <NavLink to="/profile" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                👤 {user.full_name?.split(' ').pop()}
              </NavLink>
              <button className="nav-link" onClick={() => { logout(); navigate('/'); }}
                style={{ color: '#ef4444', cursor: 'pointer' }}>
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                Đăng nhập
              </NavLink>
              <NavLink to="/register" className="btn btn-primary btn-sm">
                Đăng ký
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
