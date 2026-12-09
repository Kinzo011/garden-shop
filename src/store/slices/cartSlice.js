import { createSlice } from '@reduxjs/toolkit';

const loadCart = () => {
  try { return JSON.parse(localStorage.getItem('garden_cart')) || []; } catch { return []; }
};
const saveCart = (items) => localStorage.setItem('garden_cart', JSON.stringify(items));

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: loadCart() },
  reducers: {
    addToCart: (state, action) => {
      const { product, count = 1 } = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) existing.count += count;
      else state.items.push({ ...product, count });
      saveCart(state.items);
    },
    incrementCount: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.count += 1;
      saveCart(state.items);
    },
    decrementCount: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) {
        if (item.count > 1) item.count -= 1;
        else state.items = state.items.filter((i) => i.id !== action.payload);
      }
      saveCart(state.items);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
      saveCart(state.items);
    },
    clearCart: (state) => { state.items = []; saveCart([]); }
  }
});

export const { addToCart, incrementCount, decrementCount, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
