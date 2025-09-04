const { createSlice } = require("@reduxjs/toolkit");
const { RequestStatus } = require("../utils/requestEnum");
const { whilePending, whileFulfilling } = require("../utils/stateStore");
const { default: coupons } = require("../client/coupons");

const couponsSlice = createSlice({
  name: "coupons",
  initialState: {
    coupon: {
      status: RequestStatus.IDLE,
      error: null,
    },
    coupons: {
      status: RequestStatus.IDLE,
      error: null,
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(coupons.validate.pending, whilePending("coupon"))
      .addCase(coupons.validate.fulfilled, whileFulfilling("coupon",(storeState, state, data)=>{
        if(state.error)
        state.data=null;
      }));
  },
});

export default couponsSlice.reducer;
