import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "./axios.config";
import { deconstructResponse } from "../utils/stateStore";
const ENDPOINT = "orders";

const checkout = createAsyncThunk(
  "orders/checkout",
  async ({products, couponCode}) => {
    return deconstructResponse(axiosInstance.post, [
      `${ENDPOINT}/checkout`,
      {
        products,
        coupon_code: couponCode,
      },
    ]);
  }
);

const checkoutSuccess = createAsyncThunk(
  "orders/checkoutSuccess",
  async (sessionId) => {
    
    return deconstructResponse(axiosInstance.post, [
      `${ENDPOINT}/checkout-success`,
      {
        session_id: sessionId,
      },
    ]);
  }
);
const orders = {
  checkout,
  checkoutSuccess,
};

export default orders;
