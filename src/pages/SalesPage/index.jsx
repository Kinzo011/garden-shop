import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../store/slices/productsSlice';
import ProductCard from '../../components/ProductCard';
import FilterBar from '../../components/FilterBar';
import { filterAndSortProducts } from '../../utils/filterProducts';

export default function SalesPage() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.list);
  const [filters, setFilters] = useState({ minPrice: '', maxPrice: '', onlyDiscount: true, sort: 'default' });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filtered = filterAndSortProducts(products, { ...filters, onlyDiscount: true });

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <h1 style={{ fontSize: '64px', fontWeight: 700, marginBottom: '40px' }}>Discounted items</h1>
      <FilterBar filters={filters} setFilters={setFilters} hideDiscountCheckbox />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }}>
        {filtered.map((item) => <ProductCard key={item.id} product={item} />)}
      </div>
    </div>
  );
}
