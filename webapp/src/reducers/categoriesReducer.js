import { createSlice } from "@reduxjs/toolkit";
import category from "../client/category";
import { RequestStatus } from "../utils/requestEnum";
import { whileFulfilling, whilePending } from "../utils/stateStore";

const categoriesSlice = createSlice({
  name: "catgories",
  initialState: {
    fetch: {
      data: null,
      fetchingDisabled: false,
      status: RequestStatus.IDLE,
      error: null,
    },
    add: {
      data: null,
      status: RequestStatus.IDLE,
      message: null,
      error: null,
    },
    remove: {
      data: null,
      status: RequestStatus.IDLE,
      message: null,
      error: null,
    },
  },
  reducers: {
    clearCategoriesData: (state, action) => {
      state["fetch"].data = null;
      state["fetch"].fetchingDisabled = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(category.fetch.pending, whilePending("fetch"))
      .addCase(category.fetch.fulfilled, whileFulfilling("fetch"))
      .addCase(category.add.pending, whilePending("add"))
      .addCase(category.add.fulfilled, whileFulfilling("add"))

      .addCase(category.remove.pending, whilePending("remove"))
      .addCase(category.remove.fulfilled, whileFulfilling("remove",(storeState, state, data) => {        
          storeState["fetch"].data = storeState["fetch"].data.filter(
            (category) => category.id !== data.id
          );
        }));
  },
});
export const { clearCategoriesData } = categoriesSlice.actions;

export default categoriesSlice.reducer;
