import { createSlice } from "@reduxjs/toolkit";
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: [],

  reducers: {
    addtowishlist: (state, action) => {
      const existItem = state.find((item) => item.id === action.payload.id);
      if (!existItem) {
        state.push({ ...action.payload, quantity: 1 });

      } 
    },
  },
});

export const { addtowishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;