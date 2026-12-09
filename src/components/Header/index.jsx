import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import logo from '../../assets/logo.svg';
import cartIcon from '../../assets/icons/cart.svg';
import styles from './Header.module.css';

export default function Header() {
  const totalCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.count, 0)
  );

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo}>
          <img src={logo} alt="Garden Shop" />
        </Link>
        <nav className={styles.nav}>
          <NavLink to="/" className={({ isActive }) => (isActive ? styles.active : '')}>Main Page</NavLink>
          <NavLink to="/categories" className={({ isActive }) => (isActive ? styles.active : '')}>Categories</NavLink>
          <NavLink to="/products" className={({ isActive }) => (isActive ? styles.active : '')}>All products</NavLink>
          <NavLink to="/sales" className={({ isActive }) => (isActive ? styles.active : '')}>All sales</NavLink>
        </nav>
        <Link to="/cart" className={styles.cartLink}>
          <img src={cartIcon} alt="Cart" />
          {totalCount > 0 && <span className={styles.badge}>{totalCount}</span>}
        </Link>
      </div>
    </header>
  );
}
