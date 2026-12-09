import React from 'react';
import { Link } from 'react-router-dom';
import styles from './CategoryCard.module.css';

export default function CategoryCard({ category }) {
  return (
    <Link to={`/categories/${category.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={`http://localhost:3333${category.image}`} alt={category.title} />
      </div>
      <h3 className={styles.title}>{category.title}</h3>
    </Link>
  );
}
