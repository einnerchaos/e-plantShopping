import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {},
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const p = action.payload;
      if (!state.items[p.id]) {
        state.items[p.id] = { ...p, quantity: 1 };
      }
    },
    removeItem: (state, action) => {
      const id = action.payload;
      delete state.items[id];
    },
    updateQuantity: (state, action) => {
      const { id, delta } = action.payload;
      const item = state.items[id];
      if (!item) return;
      const next = item.quantity + delta;
      if (next <= 0) delete state.items[id];
      else item.quantity = next;
    },
    clearCart: (state) => {
      state.items = {};
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
