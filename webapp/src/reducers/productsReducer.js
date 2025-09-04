import { createSlice } from "@reduxjs/toolkit";
import { RequestStatus } from "../utils/requestEnum";
import products from "../client/products";
import { whileFulfilling, whilePending } from "../utils/stateStore";

const productsSlice = createSlice({
  name: "products",
  initialState: {
    fetch: {
      data: null,
      status: RequestStatus.IDLE,
      error: null,
      fetchingDisabled: false
    },
    featuredProducts: {
      data: null,
      status: RequestStatus.IDLE,
      error: null,
    },
    categorizedProducts: {
      data: null,
      status: RequestStatus.IDLE,
      error: null,
    },
    toggleFeature: {
      data: null,
      status: RequestStatus.IDLE,
      error: null,
    },
    add: {
      data: null,
      message: null,
      status: RequestStatus.IDLE,
      error: null,
    },
    remove: {
      message: null,
      status: RequestStatus.IDLE,
      error: null,
    },
  },
  reducers: {
      clearProductsData: (state, action) => {
      state["fetch"].data = null;
      state["fetch"].fetchingDisabled= false;
    },clearCategorizedProductsData: (state, action) => {
      state.categorizedProducts.data = null;
      state.categorizedProducts.fetchingDisabled= false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(products.fetch.pending, whilePending("fetch"))
      .addCase(products.getByCategory.pending, whilePending("categorizedProducts"))
      .addCase(products.getFeatured.pending, whilePending("featuredProducts"))
      .addCase(products.add.pending, whilePending("add"))
      .addCase(products.remove.pending, whilePending("remove"))

      .addCase(products.toggleFeature.pending, whilePending("toggleFeature"))

      .addCase(products.fetch.fulfilled, whileFulfilling("fetch"))
      .addCase(products.getByCategory.fulfilled, whileFulfilling("categorizedProducts"))
      .addCase(
        products.getFeatured.fulfilled,
        whileFulfilling("featuredProducts")
      )
      .addCase(products.add.fulfilled, whileFulfilling("add"))
      .addCase(
        products.toggleFeature.fulfilled,
        whileFulfilling("toggleFeature", (storeState, state, data) => {
          storeState["fetch"].data = storeState["fetch"].data.map((product) =>
            product.id === data.id
              ? { ...product, is_featured: data.is_featured }
              : product
          );
        })
      )
      .addCase(
        products.remove.fulfilled,
        whileFulfilling("remove", (storeState, data) => {
          storeState["fetch"].data = storeState["fetch"].data.filter(
            (product) => product.id !== data.id
          );
        })
      );
  },
});
export const {clearProductsData,clearCategorizedProductsData} =productsSlice.actions;

export default productsSlice.reducer;
