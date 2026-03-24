import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const fmtPrice = (p) => Number(p).toLocaleString('vi-VN') + ' ₫';
const ICONS = { laptop: '💻', mobile: '📱' };

export default function CartPage() {
  const { cart, updateItem, removeItem, clearCart } = useCart();
  const navigate = useNavigate();

  if (!cart) return <div className="loading"><div className="spinner" /></div>;

  const items = cart.items || [];

  return (
    <div className="page">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>🛒 Giỏ hàng của bạn</h1>
        {items.length > 0 && (
          <button className="btn btn-secondary btn-sm" onClick={() => { if (window.confirm('Xóa toàn bộ giỏ hàng?')) clearCart(); }}>
            🗑 Xóa tất cả
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🛒</div>
          <h3>Giỏ hàng trống</h3>
          <p style={{ marginBottom: 16 }}>Hãy thêm sản phẩm vào giỏ hàng nhé!</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>Mua sắm ngay</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, alignItems: 'start' }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '0 20px' }}>
            {items.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-icon">{ICONS[item.product_type] || '📦'}</div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.product_name}</div>
                  <div className="cart-item-type">{item.product_type}</div>
                  <div className="cart-item-price">{fmtPrice(item.product_price)}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => updateItem(item.id, item.quantity - 1)}>−</button>
                    <span className="qty-val">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateItem(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <div style={{ fontWeight: 800, color: 'var(--primary)' }}>{fmtPrice(item.subtotal)}</div>
                  <button className="btn btn-danger btn-sm" onClick={() => removeItem(item.id)}>Xóa</button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Tóm tắt đơn hàng</h3>
            {items.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6, color: 'var(--text-muted)' }}>
                <span style={{ flex: 1, marginRight: 8, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.product_name} ×{item.quantity}
                </span>
                <span style={{ flexShrink: 0 }}>{fmtPrice(item.subtotal)}</span>
              </div>
            ))}
            <div className="cart-total">
              <span>Tổng cộng</span>
              <span style={{ color: 'var(--primary)' }}>{fmtPrice(cart.total_price)}</span>
            </div>
            <button className="btn btn-primary btn-full" style={{ marginTop: 16 }}
              onClick={() => alert('Tính năng thanh toán đang phát triển!')}>
              Tiến hành thanh toán →
            </button>
            <button className="btn btn-secondary btn-full" style={{ marginTop: 8 }} onClick={() => navigate('/')}>
              ← Tiếp tục mua sắm
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
