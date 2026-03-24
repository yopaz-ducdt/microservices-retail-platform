import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const ICONS = { laptop: '💻', mobile: '📱' };

export default function ProductCard({ product, type }) {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const fmtPrice = (p) => Number(p).toLocaleString('vi-VN') + ' ₫';

  const handleAdd = async (e) => {
    e.stopPropagation();
    if (!user) { navigate('/login'); return; }
    setAdding(true);
    try {
      await addToCart(product, type);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      alert('Không thể thêm vào giỏ hàng.');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="product-card">
      <div className="product-img">{ICONS[type] || '📦'}</div>
      <div className="product-info">
        <div style={{ marginBottom: 4 }}>
          <span className={`badge badge-${type}`}>{type === 'laptop' ? 'Laptop' : 'Mobile'}</span>
        </div>
        <div className="product-name">{product.name}</div>
        <div className="product-price">{fmtPrice(product.price)}</div>
        {type === 'laptop' && product.cpu && (
          <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 4 }}>
            {product.cpu} · {product.ram}
          </div>
        )}
        {type === 'mobile' && product.chip && (
          <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 4 }}>
            {product.chip} · {product.ram}
          </div>
        )}
      </div>
      <div className="product-actions">
        <button
          className={`btn ${added ? 'btn-outline' : 'btn-primary'} btn-full btn-sm`}
          onClick={handleAdd}
          disabled={adding || product.status === 'out_of_stock'}
        >
          {product.status === 'out_of_stock'
            ? 'Hết hàng'
            : adding ? '...'
            : added ? '✓ Đã thêm'
            : '🛒 Thêm vào giỏ'}
        </button>
      </div>
    </div>
  );
}
