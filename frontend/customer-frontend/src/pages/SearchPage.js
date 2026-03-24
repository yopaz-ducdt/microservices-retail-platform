import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchAPI } from '../services/api';
import ProductCard from '../components/ProductCard';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const [results, setResults] = useState({ laptops: [], mobiles: [] });
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    if (!q) return;
    setLoading(true);
    searchAPI.search(q)
      .then(res => setResults(res.data))
      .catch(() => setResults({ laptops: [], mobiles: [] }))
      .finally(() => setLoading(false));
  }, [q]);

  const laptops = results.laptops || [];
  const mobiles = results.mobiles || [];
  const total = laptops.length + mobiles.length;

  const showLaptops = tab === 'all' || tab === 'laptop';
  const showMobiles = tab === 'all' || tab === 'mobile';

  return (
    <div className="page">
      <h1 className="page-title">
        🔍 Kết quả tìm kiếm: "<span style={{ color: 'var(--primary)' }}>{q}</span>"
      </h1>

      {loading ? (
        <div className="loading"><div className="spinner" /></div>
      ) : (
        <>
          <div style={{ color: 'var(--text-muted)', marginBottom: 16, fontSize: 13.5 }}>
            Tìm thấy <strong>{total}</strong> sản phẩm
            {total > 0 && ` (${laptops.length} laptop, ${mobiles.length} điện thoại)`}
          </div>

          <div className="tabs">
            {[
              { key: 'all', label: `Tất cả (${total})` },
              { key: 'laptop', label: `💻 Laptop (${laptops.length})` },
              { key: 'mobile', label: `📱 Mobile (${mobiles.length})` },
            ].map(t => (
              <button key={t.key} className={`tab${tab === t.key ? ' active' : ''}`}
                onClick={() => setTab(t.key)}>{t.label}</button>
            ))}
          </div>

          {total === 0 ? (
            <div className="empty-state">
              <div className="icon">😕</div>
              <h3>Không tìm thấy sản phẩm nào</h3>
              <p>Hãy thử từ khóa khác nhé!</p>
            </div>
          ) : (
            <>
              {showLaptops && laptops.length > 0 && (
                <div style={{ marginBottom: 28 }}>
                  {tab === 'all' && <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>💻 Laptop</h2>}
                  <div className="product-grid">
                    {laptops.map(p => <ProductCard key={p.id} product={p} type="laptop" />)}
                  </div>
                </div>
              )}
              {showMobiles && mobiles.length > 0 && (
                <div>
                  {tab === 'all' && <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>📱 Điện thoại</h2>}
                  <div className="product-grid">
                    {mobiles.map(p => <ProductCard key={p.id} product={p} type="mobile" />)}
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
