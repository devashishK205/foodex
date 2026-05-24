import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  shopId: null, // A cart usually belongs to a single shop
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { food, quantity = 1 } = action.payload;
      
      // If adding from a different shop, clear cart first or reject. Here we just clear for simplicity
      if (state.shopId && state.shopId !== food.shop?._id && food.shop?._id) {
          state.items = [];
          state.shopId = food.shop._id;
      } else if (!state.shopId && food.shop?._id) {
          state.shopId = food.shop._id;
      }

      const existingItem = state.items.find(item => item._id === food._id);
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({ ...food, quantity });
      }
    },
    increaseQuantity: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item._id === id);
      if (existingItem) {
        existingItem.quantity += 1;
      }
    },
    decreaseQuantity: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item._id === id);
      if (existingItem && existingItem.quantity > 1) {
        existingItem.quantity -= 1;
      }
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter(item => item._id !== id);
      if (state.items.length === 0) {
          state.shopId = null;
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.shopId = null;
    }
  },
});

export const { addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
