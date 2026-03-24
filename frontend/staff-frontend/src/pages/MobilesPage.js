import React from 'react';
import ProductTable from '../components/ProductTable';
import { mobileAPI } from '../services/api';

const FORM_FIELDS = [
  { key: 'name', label: 'Tên điện thoại', required: true },
  { key: 'price', label: 'Giá (VNĐ)', type: 'number', required: true },
  { key: 'stock_quantity', label: 'Số lượng tồn', type: 'number', required: true },
  { key: 'chip', label: 'Chip' },
  { key: 'ram', label: 'RAM' },
  { key: 'storage', label: 'Bộ nhớ trong' },
  { key: 'screen_size', label: 'Màn hình' },
  { key: 'battery', label: 'Pin' },
  { key: 'rear_camera', label: 'Camera sau' },
  { key: 'os', label: 'Hệ điều hành' },
  { key: 'color', label: 'Màu sắc' },
  { key: 'description', label: 'Mô tả', type: 'textarea' },
  { key: 'status', label: 'Trạng thái', type: 'select', options: [
    { value: 'active', label: 'Đang bán' },
    { value: 'inactive', label: 'Ngừng bán' },
    { value: 'out_of_stock', label: 'Hết hàng' },
  ]},
];

const DEFAULT = { name: '', price: '', stock_quantity: 0, chip: '', ram: '', storage: '', screen_size: '', battery: '', rear_camera: '', os: '', color: '', description: '', status: 'active' };

export default function MobilesPage() {
  return (
    <ProductTable
      title="Danh sách Điện thoại"
      api={mobileAPI}
      formFields={FORM_FIELDS}
      defaultForm={DEFAULT}
      extraColumns={[
        { key: 'chip', label: 'Chip' },
        { key: 'ram', label: 'RAM' },
      ]}
    />
  );
}
