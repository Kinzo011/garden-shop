import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsByCategory } from '../../store/slices/productsSlice';
import ProductCard from '../../components/ProductCard';
import FilterBar from '../../components/FilterBar';
import { filterAndSortProducts } from '../../utils/filterProducts';

export default function CategoryProductsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const categoryData = useSelector((state) => state.products.categoryData);
  const [filters, setFilters] = useState({ minPrice: '', maxPrice: '', onlyDiscount: false, sort: 'default' });

  useEffect(() => {
    dispatch(fetchProductsByCategory(id));
  }, [dispatch, id]);

  if (!categoryData) return null;

  const filtered = filterAndSortProducts(categoryData.data || [], filters);

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <h1 style={{ fontSize: '64px', fontWeight: 700, marginBottom: '40px' }}>
        {categoryData.category?.title}
      </h1>
      <FilterBar filters={filters} setFilters={setFilters} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }}>
        {filtered.map((item) => <ProductCard key={item.id} product={item} />)}
      </div>
    </div>
  );
}
