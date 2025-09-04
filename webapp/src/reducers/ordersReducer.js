import orders from "../client/orders";

const { createSlice } = require("@reduxjs/toolkit");
const { RequestStatus } = require("../utils/requestEnum");
const { whilePending, whileFulfilling } = require("../utils/stateStore");

const ordersSlice = createSlice({
  name: "orders",
  initialState: {
    checkout: {
      status: RequestStatus.IDLE,
      error: null,
    },
    success: {
      status: RequestStatus.IDLE,
      error: null,
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(orders.checkout.pending, whilePending("checkout"))
      .addCase(orders.checkout.fulfilled, whileFulfilling("checkout"))
  },
});

export default ordersSlice.reducer;
