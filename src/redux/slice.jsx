import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],

  reducers: {
    
    AddTocartbtn: (state, action) => {
      const existItem = state.find((item) => item.id === action.payload.id);
      if (existItem) {
        existItem.quantity += 1; 
      } else {
        state.push({ ...action.payload, quantity: 1 }); 
      }
    },

    
    removeFromCart: (state, action) => {
      return state.filter((item) => item.id !== action.payload); 
    },

    
    IncrementQty: (state, action) => {
      const item = state.find((i) => i.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },

    
    DecrementQty: (state, action) => {
      const item = state.find((i) => i.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    
    clearCart: () => [],
  },
});

export const { AddTocartbtn, removeFromCart, clearCart, DecrementQty, IncrementQty } =
  cartSlice.actions;

export default cartSlice.reducer;
