import React, { useState, useEffect, useCallback } from 'react';

const BADGE = { active: ['badge badge-green', 'Đang bán'], inactive: ['badge badge-gray', 'Ngừng bán'], out_of_stock: ['badge badge-red', 'Hết hàng'] };

export default function ProductTable({ title, api, fields, formFields, defaultForm, extraColumns = [] }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(defaultForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getAll(search ? { search } : {});
      setItems(res.data.results || res.data);
    } catch { setItems([]); }
    setLoading(false);
  }, [api, search]);

  useEffect(() => { load(); }, [load]);

  const openAdd = () => { setEditItem(null); setForm(defaultForm); setError(''); setShowModal(true); };
  const openEdit = (item) => { setEditItem(item); setForm(item); setError(''); setShowModal(true); };

  const handleSave = async (e) => {
    e.preventDefault(); setSaving(true); setError('');
    try {
      if (editItem) await api.update(editItem.id, form);
      else await api.create(form);
      setShowModal(false); load();
    } catch (err) {
      const d = err.response?.data;
      setError(d ? Object.values(d).flat().join(' ') : 'Có lỗi xảy ra.');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try { await api.delete(id); load(); } catch { alert('Xóa thất bại.'); }
    setDeleteId(null);
  };

  const fmtPrice = (p) => Number(p).toLocaleString('vi-VN') + ' ₫';

  return (
    <div>
      <div className="toolbar">
        <input className="form-control search-input" placeholder="Tìm kiếm..."
          value={search} onChange={e => setSearch(e.target.value)} />
        <button className="btn btn-primary" onClick={openAdd}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
          Thêm mới
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 style={{ fontSize: 15 }}>{title}</h3>
          <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{items.length} sản phẩm</span>
        </div>
        <div className="table-wrap">
          {loading ? <div style={{ padding: 32, textAlign: 'center' }}><div className="spinner" style={{ margin: '0 auto' }} /></div> : (
            <table>
              <thead>
                <tr>
                  <th>ID</th><th>Tên sản phẩm</th><th>Giá</th><th>Tồn kho</th>
                  {extraColumns.map(c => <th key={c.key}>{c.label}</th>)}
                  <th>Trạng thái</th><th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 && <tr><td colSpan={7 + extraColumns.length} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>Không có dữ liệu</td></tr>}
                {items.map(item => (
                  <tr key={item.id}>
                    <td style={{ color: 'var(--text-muted)' }}>#{item.id}</td>
                    <td style={{ fontWeight: 600, maxWidth: 200 }}>{item.name}</td>
                    <td className="price">{fmtPrice(item.price)}</td>
                    <td>{item.stock_quantity}</td>
                    {extraColumns.map(c => <td key={c.key}>{c.render ? c.render(item) : item[c.key]}</td>)}
                    <td><span className={BADGE[item.status]?.[0] || 'badge badge-gray'}>{BADGE[item.status]?.[1] || item.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-secondary btn-sm" onClick={() => openEdit(item)}>Sửa</button>
                        <button className="btn btn-danger btn-sm" onClick={() => setDeleteId(item.id)}>Xóa</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <h3>{editItem ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm mới'}</h3>
              <button className="btn-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSave}>
              <div className="modal-body">
                {error && <div className="alert alert-error">{error}</div>}
                {formFields.map(f => (
                  <div className="form-group" key={f.key}>
                    <label>{f.label}{f.required && ' *'}</label>
                    {f.type === 'select' ? (
                      <select className="form-control" value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} required={f.required}>
                        <option value="">-- Chọn --</option>
                        {f.options?.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    ) : f.type === 'textarea' ? (
                      <textarea className="form-control" value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
                    ) : (
                      <input className="form-control" type={f.type || 'text'} value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} required={f.required} />
                    )}
                  </div>
                ))}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Hủy</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Đang lưu...' : 'Lưu'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: 380 }}>
            <div className="modal-header"><h3>Xác nhận xóa</h3></div>
            <div className="modal-body"><p>Bạn có chắc muốn xóa sản phẩm này không?</p></div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setDeleteId(null)}>Hủy</button>
              <button className="btn btn-danger" onClick={() => handleDelete(deleteId)}>Xóa</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
