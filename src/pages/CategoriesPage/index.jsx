import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../../store/slices/categoriesSlice';
import CategoryCard from '../../components/CategoryCard';
import styles from './CategoriesPage.module.css';

export default function CategoriesPage() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.categories.list);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div className={`container ${styles.page}`}>
      <h1 className={styles.title}>Categories</h1>
      <div className={styles.grid}>
        {categories.map((cat) => <CategoryCard key={cat.id} category={cat} />)}
      </div>
    </div>
  );
}
