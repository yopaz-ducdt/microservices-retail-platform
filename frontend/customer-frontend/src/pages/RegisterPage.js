import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [form, setForm] = useState({ email: '', full_name: '', phone: '', address: '', password: '', password2: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (form.password !== form.password2) { setError('Mật khẩu không khớp.'); return; }
    setLoading(true);
    try {
      await register(form);
      setSuccess('Đăng ký thành công! Đang chuyển đến trang đăng nhập...');
      setTimeout(() => navigate('/login'), 1800);
    } catch (err) {
      const d = err.response?.data;
      setError(d ? Object.values(d).flat().join(' ') : 'Đăng ký thất bại.');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>🎉 Đăng ký</h1>
        <p>Tạo tài khoản để mua sắm tại TechShop</p>
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Họ và tên *</label>
            <input className="form-control" value={form.full_name} onChange={set('full_name')} placeholder="Nguyễn Văn A" required />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input className="form-control" type="email" value={form.email} onChange={set('email')} placeholder="you@email.com" required />
          </div>
          <div className="form-group">
            <label>Số điện thoại</label>
            <input className="form-control" value={form.phone} onChange={set('phone')} placeholder="0901234567" />
          </div>
          <div className="form-group">
            <label>Địa chỉ</label>
            <input className="form-control" value={form.address} onChange={set('address')} placeholder="123 Đường ABC, Hà Nội" />
          </div>
          <div className="form-group">
            <label>Mật khẩu *</label>
            <input className="form-control" type="password" value={form.password} onChange={set('password')} placeholder="Ít nhất 6 ký tự" required />
          </div>
          <div className="form-group">
            <label>Xác nhận mật khẩu *</label>
            <input className="form-control" type="password" value={form.password2} onChange={set('password2')} placeholder="Nhập lại mật khẩu" required />
          </div>
          <button className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Đang đăng ký...' : 'Đăng ký'}
          </button>
        </form>
        <div className="auth-switch">
          Đã có tài khoản? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 700, textDecoration: 'none' }}>Đăng nhập</Link>
        </div>
      </div>
    </div>
  );
}
