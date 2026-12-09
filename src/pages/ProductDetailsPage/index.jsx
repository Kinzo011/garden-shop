import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../../store/slices/productsSlice';
import { addToCart } from '../../store/slices/cartSlice';
import styles from './ProductDetailsPage.module.css';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((state) => state.products.currentProduct);
  const [count, setCount] = useState(1);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  if (!product) return null;

  const hasDiscount = Boolean(product.discont_price);
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discont_price) / product.price) * 100)
    : 0;

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.imageCol}>
        <img src={`http://localhost:3333${product.image}`} alt={product.title} />
      </div>
      <div className={styles.infoCol}>
        <h1 className={styles.title}>{product.title}</h1>
        <div className={styles.priceRow}>
          <span className={styles.price}>${hasDiscount ? product.discont_price : product.price}</span>
          {hasDiscount && (
            <>
              <span className={styles.oldPrice}>${product.price}</span>
              <span className={styles.badge}>-{discountPercent}%</span>
            </>
          )}
        </div>
        <div className={styles.actions}>
          <div className={styles.counter}>
            <button onClick={() => setCount((c) => Math.max(1, c - 1))}>-</button>
            <span>{count}</span>
            <button onClick={() => setCount((c) => c + 1)}>+</button>
          </div>
          <button
            className="btn-primary"
            style={{ flex: 1 }}
            onClick={() => dispatch(addToCart({ product, count }))}
          >
            Add to cart
          </button>
        </div>
        <div className={styles.description}>
          <h3>Description</h3>
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  );
}
