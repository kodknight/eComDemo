import { createSlice } from "@reduxjs/toolkit";
import { RequestStatus } from "../utils/requestEnum";
import carts from "../client/carts";
import { whileFulfilling, whilePending } from "../utils/stateStore";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: {
      status: RequestStatus.IDLE,
    },
    countItems: {
      status: RequestStatus.IDLE,
    },
    addToCart: {
      status: RequestStatus.IDLE,
    },
    removeFromCart: {
      status: RequestStatus.IDLE,
    },
    updateQuatity: {
      status: RequestStatus.IDLE,
    },
  },
  reducers: {
    clearCartItems: (state, action) => {
      state.cartItems.data = null;
      state.status = RequestStatus.IDLE;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(carts.getAll.pending, whilePending("cartItems"))
      .addCase(carts.getAll.fulfilled, whileFulfilling("cartItems"))

      .addCase(carts.updateQuatity.pending, whilePending("updateQuatity"))
      .addCase(
        carts.updateQuatity.fulfilled,
        whileFulfilling("updateQuatity", (storeState, state, data) => {
          
          if (data)
            storeState.cartItems.data = storeState.cartItems.data.map(
              (cartItem) => {if (cartItem.product.id === data.product)cartItem.quantity=data.quantity; return cartItem}
            );
        })
      )

      .addCase(carts.countItems.pending, whilePending("countItems"))
      .addCase(carts.countItems.fulfilled, whileFulfilling("countItems"))

      .addCase(carts.addToCart.pending, whilePending("addToCart"))
      .addCase(
        carts.addToCart.fulfilled,
        whileFulfilling("addToCart", (storeState, state, data) => {
          if (data) storeState.countItems.data = data.length;
        })
      )

      .addCase(carts.removeFromCart.pending, whilePending("removeFromCart"))
      .addCase(
        carts.removeFromCart.fulfilled,
        whileFulfilling("removeFromCart", (storeState, state, data) => {
          if (data) {
            storeState.cartItems.data = storeState.cartItems.data.filter(
              (cartItem) => cartItem.product.id !== data.id
            );
            storeState.countItems.data -= 1;
          }
        })
      );
  },
});
export const { clearCartItems } = cartSlice.actions;

export default cartSlice.reducer;
