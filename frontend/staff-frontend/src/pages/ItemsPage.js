import React from 'react';
import ProductTable from '../components/ProductTable';
import { itemAPI } from '../services/api';

const FORM_FIELDS = [
  { key: 'name', label: 'Tên sản phẩm', required: true },
  { key: 'price', label: 'Giá (VNĐ)', type: 'number', required: true },
  { key: 'stock_quantity', label: 'Số lượng tồn', type: 'number', required: true },
  { key: 'description', label: 'Mô tả', type: 'textarea' },
  { key: 'service_type', label: 'Loại sản phẩm', type: 'select', options: [
    { value: 'laptop', label: 'Laptop' },
    { value: 'mobile', label: 'Mobile' },
    { value: 'other', label: 'Khác' },
  ]},
  { key: 'status', label: 'Trạng thái', type: 'select', options: [
    { value: 'active', label: 'Đang bán' },
    { value: 'inactive', label: 'Ngừng bán' },
    { value: 'out_of_stock', label: 'Hết hàng' },
  ]},
];

const DEFAULT = { name: '', price: '', stock_quantity: 0, description: '', service_type: 'other', status: 'active' };

export default function ItemsPage() {
  return (
    <ProductTable
      title="Danh sách sản phẩm"
      api={itemAPI}
      formFields={FORM_FIELDS}
      defaultForm={DEFAULT}
      extraColumns={[{ key: 'service_type', label: 'Loại' }]}
    />
  );
}
