import React from 'react';
import ProductTable from '../components/ProductTable';
import { laptopAPI } from '../services/api';

const FORM_FIELDS = [
  { key: 'name', label: 'Tên laptop', required: true },
  { key: 'price', label: 'Giá (VNĐ)', type: 'number', required: true },
  { key: 'stock_quantity', label: 'Số lượng tồn', type: 'number', required: true },
  { key: 'cpu', label: 'CPU' },
  { key: 'ram', label: 'RAM' },
  { key: 'storage', label: 'Ổ cứng' },
  { key: 'display', label: 'Màn hình' },
  { key: 'gpu', label: 'GPU' },
  { key: 'os', label: 'Hệ điều hành' },
  { key: 'description', label: 'Mô tả', type: 'textarea' },
  { key: 'status', label: 'Trạng thái', type: 'select', options: [
    { value: 'active', label: 'Đang bán' },
    { value: 'inactive', label: 'Ngừng bán' },
    { value: 'out_of_stock', label: 'Hết hàng' },
  ]},
];

const DEFAULT = { name: '', price: '', stock_quantity: 0, cpu: '', ram: '', storage: '', display: '', gpu: '', os: '', description: '', status: 'active' };

export default function LaptopsPage() {
  return (
    <ProductTable
      title="Danh sách Laptop"
      api={laptopAPI}
      formFields={FORM_FIELDS}
      defaultForm={DEFAULT}
      extraColumns={[
        { key: 'cpu', label: 'CPU' },
        { key: 'ram', label: 'RAM' },
      ]}
    />
  );
}
