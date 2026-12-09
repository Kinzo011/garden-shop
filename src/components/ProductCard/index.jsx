import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const hasDiscount = Boolean(product.discont_price);
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discont_price) / product.price) * 100)
    : 0;

  const handleAdd = (e) => {
    e.preventDefault();
    dispatch(addToCart({ product, count: 1 }));
  };

  return (
    <Link to={`/products/${product.id}`} className={styles.card}>
      <div className={styles.imageBox}>
        <img src={`http://localhost:3333${product.image}`} alt={product.title} />
        {hasDiscount && <span className={styles.discountBadge}>-{discountPercent}%</span>}
        <button className={styles.addBtn} onClick={handleAdd}>Add to cart</button>
      </div>
      <div className={styles.info}>
        <p className={styles.title}>{product.title}</p>
        <div className={styles.prices}>
          <span className={styles.currentPrice}>${hasDiscount ? product.discont_price : product.price}</span>
          {hasDiscount && <span className={styles.oldPrice}>${product.price}</span>}
        </div>
      </div>
    </Link>
  );
}
