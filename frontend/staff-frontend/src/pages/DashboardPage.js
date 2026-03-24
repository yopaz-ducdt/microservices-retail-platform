import React, { useEffect, useState } from 'react';
import { itemAPI, laptopAPI, mobileAPI } from '../services/api';

export default function DashboardPage() {
  const [stats, setStats] = useState({ items: null, laptops: null, mobiles: null });

  useEffect(() => {
    Promise.allSettled([itemAPI.stats(), laptopAPI.stats(), mobileAPI.stats()])
      .then(([items, laptops, mobiles]) => {
        setStats({
          items: items.status === 'fulfilled' ? items.value.data : null,
          laptops: laptops.status === 'fulfilled' ? laptops.value.data : null,
          mobiles: mobiles.status === 'fulfilled' ? mobiles.value.data : null,
        });
      });
  }, []);

  const Section = ({ title, data, color }) => (
    <div className="card" style={{ marginBottom: 20 }}>
      <div className="card-header"><h3 style={{ fontSize: 15 }}>{title}</h3></div>
      <div className="card-body">
        {data ? (
          <div className="stat-grid" style={{ marginBottom: 0 }}>
            <div className="stat-card blue"><div className="label">Tổng</div><div className="value">{data.total_items ?? data.total}</div></div>
            <div className="stat-card green"><div className="label">Đang bán</div><div className="value">{data.active}</div></div>
            <div className="stat-card red"><div className="label">Hết hàng</div><div className="value">{data.out_of_stock}</div></div>
            <div className="stat-card yellow"><div className="label">Ngừng bán</div><div className="value">{data.inactive}</div></div>
          </div>
        ) : <p style={{ color: 'var(--text-muted)' }}>Không thể tải dữ liệu.</p>}
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Tổng quan hệ thống</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: 4 }}>kiemtra01_03.13_ducdt — ducdt</p>
      </div>
      <Section title="📦 Sản phẩm chung (Staff Service)" data={stats.items} />
      <Section title="💻 Laptop (Laptop Service)" data={stats.laptops} />
      <Section title="📱 Điện thoại (Mobile Service)" data={stats.mobiles} />
    </div>
  );
}
