import React from 'react';
import styles from './FilterBar.module.css';

export default function FilterBar({ filters, setFilters, hideDiscountCheckbox = false }) {
  const handleChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className={styles.bar}>
      <div className={styles.group}>
        <label>Price</label>
        <input
          type="number"
          placeholder="from"
          value={filters.minPrice}
          onChange={(e) => handleChange('minPrice', e.target.value)}
        />
        <input
          type="number"
          placeholder="to"
          value={filters.maxPrice}
          onChange={(e) => handleChange('maxPrice', e.target.value)}
        />
      </div>

      {!hideDiscountCheckbox && (
        <div className={styles.group}>
          <label htmlFor="discount-only">Discounted items</label>
          <input
            id="discount-only"
            type="checkbox"
            checked={filters.onlyDiscount}
            onChange={(e) => handleChange('onlyDiscount', e.target.checked)}
          />
        </div>
      )}

      <div className={styles.group}>
        <label>Sorted</label>
        <select value={filters.sort} onChange={(e) => handleChange('sort', e.target.value)}>
          <option value="default">by default</option>
          <option value="newest">newest</option>
          <option value="price-desc">price: high-low</option>
          <option value="price-asc">price: low-high</option>
        </select>
      </div>
    </div>
  );
}
