import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ full_name: user?.full_name || '', phone: user?.phone || '', address: user?.address || '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true); setSuccess(''); setError('');
    try {
      const res = await authAPI.updateProfile(form);
      const updated = res.data.customer || res.data;
      setUser(updated);
      localStorage.setItem('customer_user', JSON.stringify(updated));
      setSuccess('Cập nhật thông tin thành công!');
    } catch (err) {
      const d = err.response?.data;
      setError(d ? Object.values(d).flat().join(' ') : 'Cập nhật thất bại.');
    } finally { setLoading(false); }
  };

  return (
    <div className="page" style={{ maxWidth: 600 }}>
      <h1 className="page-title">👤 Thông tin cá nhân</h1>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid var(--border)' }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 22, fontWeight: 800 }}>
            {user?.full_name?.[0]?.toUpperCase() || '?'}
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>{user?.full_name}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>{user?.email}</div>
          </div>
        </div>

        {success && <div className="alert alert-success">{success}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSave}>
          <div className="form-group">
            <label>Họ và tên</label>
            <input className="form-control" value={form.full_name} onChange={set('full_name')} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input className="form-control" value={user?.email || ''} disabled style={{ background: 'var(--surface-2)', cursor: 'not-allowed' }} />
          </div>
          <div className="form-group">
            <label>Số điện thoại</label>
            <input className="form-control" value={form.phone} onChange={set('phone')} placeholder="0901234567" />
          </div>
          <div className="form-group">
            <label>Địa chỉ</label>
            <input className="form-control" value={form.address} onChange={set('address')} placeholder="123 Đường ABC, Hà Nội" />
          </div>
          <button className="btn btn-primary" disabled={loading}>
            {loading ? 'Đang lưu...' : '💾 Lưu thay đổi'}
          </button>
        </form>
      </div>
    </div>
  );
}
