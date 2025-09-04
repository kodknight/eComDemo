import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "./axios.config";
import { deconstructResponse } from "../utils/stateStore";
const ENDPOINT = "carts";

const getAll = createAsyncThunk("cart/getAll", async () => {
  return await deconstructResponse(axiosInstance.get, [`${ENDPOINT}`]);
});

const countItems = createAsyncThunk("cart/countItems", async () => {
  return await deconstructResponse(axiosInstance.get, [`${ENDPOINT}?count=true`]);
});

const addToCart = createAsyncThunk("cart/addToCart", async (productId) => {
  return await deconstructResponse(axiosInstance.post, [
    `${ENDPOINT}`,
    { id: productId },
  ]);
});
const updateQuatity = createAsyncThunk(
  "cart/updateQuatity",
  async ({productId, quantity}) => {
        console.log(typeof(quantity));

    return await deconstructResponse(axiosInstance.patch, [
      `${ENDPOINT}/${productId}`,
      { quantity },
    ]);
  }
);
const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async (productId) => {
    return await deconstructResponse(axiosInstance.delete, [
      `${ENDPOINT}/${productId}`,
    ]);
  }
);
const carts = {
  getAll,
  countItems,
  addToCart,
  updateQuatity,
  removeFromCart,
};

export default carts;
