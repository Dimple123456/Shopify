import { configureStore } from "@reduxjs/toolkit";

import cartSlice from './slice'
import wishlistSlice from './wishlist'

export const store =  configureStore({
    
    reducer:{
        cart:cartSlice,
        wishlist:wishlistSlice
    }


})


