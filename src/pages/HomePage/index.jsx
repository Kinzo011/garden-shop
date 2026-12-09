import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../../store/slices/categoriesSlice';
import { fetchProducts } from '../../store/slices/productsSlice';
import CategoryCard from '../../components/CategoryCard';
import ProductCard from '../../components/ProductCard';
import DiscountForm from '../../components/DiscountForm';
import bannerImg from '../../assets/main-banner.jpg';
import styles from './HomePage.module.css';

export default function HomePage() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.categories.list.slice(0, 4));
  const saleProducts = useSelector((state) =>
    state.products.list.filter((p) => p.discont_price).slice(0, 4)
  );

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div>
      <section className={styles.hero} style={{ backgroundImage: `url(${bannerImg})` }}>
        <div className="container">
          <h1 className={styles.heroTitle}>Amazing Discounts on Garden Products!</h1>
          <Link to="/sales" className="btn-primary">Check out</Link>
        </div>
      </section>

      <div className="container">
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>Categories</h2>
            <div className={styles.line} />
            <Link to="/categories" className={styles.navChip}>All categories</Link>
          </div>
          <div className={styles.grid4}>
            {categories.map((cat) => <CategoryCard key={cat.id} category={cat} />)}
          </div>
        </section>

        <DiscountForm />

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>Sale</h2>
            <div className={styles.line} />
            <Link to="/sales" className={styles.navChip}>All sales</Link>
          </div>
          <div className={styles.grid4}>
            {saleProducts.map((prod) => <ProductCard key={prod.id} product={prod} />)}
          </div>
        </section>
      </div>
    </div>
  );
}
