import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchProducts = createAsyncThunk('products/fetchAll', async () => {
  const res = await fetch('http://localhost:3333/products/all');
  return res.json();
});

export const fetchProductsByCategory = createAsyncThunk('products/fetchByCategory', async (id) => {
  const res = await fetch(`http://localhost:3333/categories/${id}`);
  return res.json();
});

export const fetchProductById = createAsyncThunk('products/fetchById', async (id) => {
  const res = await fetch(`http://localhost:3333/products/${id}`);
  return res.json();
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { list: [], categoryData: null, currentProduct: null, status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.fulfilled, (state, action) => { state.list = action.payload; state.status = 'succeeded'; })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => { state.categoryData = action.payload; state.status = 'succeeded'; })
      .addCase(fetchProductById.fulfilled, (state, action) => { state.currentProduct = Array.isArray(action.payload) ? action.payload[0] : action.payload; state.status = 'succeeded'; });
  }
});

export default productsSlice.reducer;
