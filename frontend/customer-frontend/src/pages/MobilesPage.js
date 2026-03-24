import React, { useEffect, useState } from 'react';
import { mobileAPI } from '../services/api';
import ProductCard from '../components/ProductCard';

export default function MobilesPage() {
  const [mobiles, setMobiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setLoading(true);
    mobileAPI.getAll(query ? { search: query, status: 'active' } : { status: 'active' })
      .then(res => setMobiles(res.data.results || res.data))
      .catch(() => setMobiles([]))
      .finally(() => setLoading(false));
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(search);
  };

  return (
    <div className="page">
      <h1 className="page-title">📱 Điện thoại</h1>
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <input className="form-control" style={{ maxWidth: 400 }}
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Tìm điện thoại theo tên, chip, OS..." />
        <button type="submit" className="btn btn-primary">Tìm kiếm</button>
        {query && <button type="button" className="btn btn-secondary" onClick={() => { setSearch(''); setQuery(''); }}>Xóa</button>}
      </form>
      {loading
        ? <div className="loading"><div className="spinner" /></div>
        : mobiles.length === 0
          ? <div className="empty-state"><div className="icon">📱</div><h3>Không tìm thấy điện thoại nào</h3><p>Thử từ khóa khác nhé!</p></div>
          : <div className="product-grid">{mobiles.map(p => <ProductCard key={p.id} product={p} type="mobile" />)}</div>
      }
    </div>
  );
}
