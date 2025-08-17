import { configureStore, createSlice } from "@reduxjs/toolkit";

const productsSlice = createSlice({
  name: "products",
  initialState: { items: [], cart: [] },
  reducers: {
    setProducts: (s, a) => { s.items = a.payload },
    addOne: (s, a) => { s.items.unshift(a.payload) }, // optimistic add
    addToCart: (s, a) => { s.cart.push(a.payload) },
    removeFromCart: (s, a) => { s.cart = s.cart.filter(p => p.$id !== a.payload) },
    clearCart: (s) => { s.cart = [] },
  }
});

export const { setProducts, addOne, addToCart, removeFromCart, clearCart } = productsSlice.actions;

export const store = configureStore({
  reducer: { products: productsSlice.reducer }
});
