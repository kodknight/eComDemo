import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../reducers/authReducer";
import usersSlice from "../reducers/usersReducer";
import productsSlice from "../reducers/productsReducer";
import analyticsSlice from "../reducers/analyticsReducer";
import categoriesSlice from "../reducers/categoriesReducer";
import cartSlice from "../reducers/cartReducer";
import couponsSlice from "../reducers/couponsReducer";
import ordersSlice from "../reducers/ordersReducer";
// const persistedState = loadState();

export const store = configureStore({
  reducer: {
    auth: authSlice,
    users: usersSlice,
    products: productsSlice,
    analytics: analyticsSlice,
    categories: categoriesSlice,
    cart: cartSlice,
    coupons: couponsSlice,
    orders: ordersSlice,
  },
  // preloadedState: persistedState, // Load saved state
});
// Save to localStorage on every change
// store.subscribe(() => {

//     saveState({
//     auth: { user: store.getState().auth?.user?._id }, // Only persist this slice
//   });
// });

// // localStorage.js
// export function saveState(state) {
//   try {
//     const serializedState = JSON.stringify(state);
//     localStorage.setItem("reduxState", serializedState);
//   } catch (err) {
//     console.error("Could not save state", err);
//   }
// }

// export function loadState() {
//   try {
//     const serializedState = localStorage.getItem("reduxState");
//     if (serializedState === null) return undefined;
//     console.log(JSON.parse(serializedState));

//     return JSON.parse(serializedState);
//   } catch (err) {
//     console.error("Could not load state", err);
//     return undefined;
//   }
// }
