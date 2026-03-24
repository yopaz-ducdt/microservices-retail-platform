import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { laptopAPI, mobileAPI } from '../services/api';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [laptops, setLaptops] = useState([]);
  const [mobiles, setMobiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.allSettled([
      laptopAPI.getAll({ status: 'active' }),
      mobileAPI.getAll({ status: 'active' }),
    ]).then(([l, m]) => {
      const lData = l.status === 'fulfilled' ? (l.value.data.results || l.value.data) : [];
      const mData = m.status === 'fulfilled' ? (m.value.data.results || m.value.data) : [];
      setLaptops(lData.slice(0, 4));
      setMobiles(mData.slice(0, 4));
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="loading"><div className="spinner" /></div>;

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
        color: '#fff', padding: '48px 20px', textAlign: 'center'
      }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 10 }}>
          🛍 TechShop
        </h1>
        <p style={{ fontSize: 16, opacity: .9, marginBottom: 24 }}>
          Laptop & Điện thoại chính hãng — Giá tốt nhất
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn" style={{ background: '#fff', color: '#f97316', fontWeight: 800 }}
            onClick={() => navigate('/laptops')}>💻 Xem Laptop</button>
          <button className="btn" style={{ background: 'rgba(255,255,255,.15)', color: '#fff', border: '2px solid rgba(255,255,255,.5)' }}
            onClick={() => navigate('/mobiles')}>📱 Xem Mobile</button>
        </div>
      </div>

      <div className="page">
        {/* Laptops section */}
        <div style={{ marginBottom: 36 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h2 className="page-title" style={{ marginBottom: 0 }}>💻 Laptop nổi bật</h2>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/laptops')}>Xem tất cả →</button>
          </div>
          {laptops.length === 0
            ? <div className="empty-state"><div className="icon">💻</div><h3>Chưa có laptop nào</h3></div>
            : <div className="product-grid">{laptops.map(p => <ProductCard key={p.id} product={p} type="laptop" />)}</div>
          }
        </div>

        {/* Mobiles section */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h2 className="page-title" style={{ marginBottom: 0 }}>📱 Điện thoại nổi bật</h2>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/mobiles')}>Xem tất cả →</button>
          </div>
          {mobiles.length === 0
            ? <div className="empty-state"><div className="icon">📱</div><h3>Chưa có điện thoại nào</h3></div>
            : <div className="product-grid">{mobiles.map(p => <ProductCard key={p.id} product={p} type="mobile" />)}</div>
          }
        </div>
      </div>
    </div>
  );
}
