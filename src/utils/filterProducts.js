export function filterAndSortProducts(products, { minPrice, maxPrice, onlyDiscount, sort }) {
  return products
    .filter((item) => {
      const actualPrice = item.discont_price || item.price;
      if (minPrice && actualPrice < Number(minPrice)) return false;
      if (maxPrice && actualPrice > Number(maxPrice)) return false;
      if (onlyDiscount && !item.discont_price) return false;
      return true;
    })
    .sort((a, b) => {
      const priceA = a.discont_price || a.price;
      const priceB = b.discont_price || b.price;
      if (sort === 'price-asc') return priceA - priceB;
      if (sort === 'price-desc') return priceB - priceA;
      if (sort === 'newest') return b.id - a.id;
      return 0;
    });
}
