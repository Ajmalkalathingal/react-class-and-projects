import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const existingData = state.find((item) => item.id == action.payload.id)

      if(!existingData){

        state.push(action.payload);
      }
      else{
        alert('product already exixt')
      }
    },
    removeFromCart: (state,action) => {
      return state.filter((item => item.id !== action.payload) )
    }
  },
});

export const { addToCart,removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
