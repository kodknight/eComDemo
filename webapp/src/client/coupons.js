import { createAsyncThunk } from "@reduxjs/toolkit";
import { deconstructResponse } from "../utils/stateStore";
import axiosInstance from "./axios.config";
const ENDPOINT = "coupons";

const fetch = createAsyncThunk("coupons/fetch",async ({ page = 1, limit = 10 }) => {
  return deconstructResponse(axiosInstance.get, [
    `${ENDPOINT}?page=${page}&limit=${limit}`,
  ]);
});

const add = createAsyncThunk("coupons/add",async (discount, expiresAt, isActive) => {
  return deconstructResponse(axiosInstance.post, [
    `${ENDPOINT}`,
    {
      discount: discount,
      expires_at: expiresAt,
      is_active: isActive,
    },
  ]);
});
const validate = createAsyncThunk("coupons/validate",async (couponCode) => {
  
  return deconstructResponse(axiosInstance.get, [
    `${ENDPOINT}/${couponCode}`,
  ]);
});
const remove = createAsyncThunk("coupons/remove",async (couponId) => {
  return deconstructResponse(axiosInstance.post[`${ENDPOINT}/${couponId}`]);
});
const coupons = {
  fetch,
  add,
  validate,
  remove,
};

export default coupons;
