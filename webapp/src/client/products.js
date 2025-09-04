import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "./axios.config";
import { toFormData } from "axios";
const ENDPOINT = "products";

const fetch = createAsyncThunk("products/fetch", async ({ page = 1, limit = 10 }) => {
  try {
    const { status, data } = await axiosInstance.get(`${ENDPOINT}?page=${page}&limit=${limit}`);
    return { status, data };
  } catch (error) {
    const { status, data } = error.response;
    return { status, data };
  }
});

const add = createAsyncThunk(
  "products/add",
  async (
    { name, description, price, image, category, isFeatured },
    thunkAPI
  ) => {
    try {
      const { status, data } = await axiosInstance.post(
        `${ENDPOINT}`,
        toFormData({
          name,
          desc: description,
          price,
          image,
          category,
          is_featured: isFeatured,
        })
      );
      return { status, data };
    } catch (error) {
      const { status, data } = error.response;
      return { status, data };
    }
  }
);

const remove = createAsyncThunk("products/remove", async (productId) => {
  try {
    const { status, data } = await axiosInstance.delete(
      `${ENDPOINT}/${productId}`
    );
    return { status, data };
  } catch (error) {
    const { status, data } = error.response;
    return { status, data };
  }
});
const getRecommendations = createAsyncThunk(
  "products/recommendations",
  async () => {
    try {
      const { status, data } = await axiosInstance.get(
        `${ENDPOINT}/recommendations`
      );
      return { status, data };
    } catch (error) {
      const { status, data } = error.response;
      return { status, data };
    }
  }
);
const getFeatured = createAsyncThunk("products/featured", async () => {
  try {
    const { status, data } = await axiosInstance.get(`${ENDPOINT}/featured`);
    return { status, data };
  } catch (error) {
    const { status, data } = error.response;
    return { status, data };
  }
});
const getByCategory = createAsyncThunk(
  "products/byCategory",
  async (category) => {
    try {
      const { status, data } = await axiosInstance.get(
        `${ENDPOINT}/category/${category}`
      );
      return { status, data };
    } catch (error) {
      const { status, data } = error.response;
      return { status, data };
    }
  }
);
const toggleFeature = createAsyncThunk(
  "products/toggleFeature",
  async (productId) => {
    try {
      const { status, data } = await axiosInstance.patch(
        `${ENDPOINT}/${productId}`
      );
      return { status, data };
    } catch (error) {
      const { status, data } = error.response;
      return { status, data };
    }
  }
);

const productsApi = {
  fetch,
  add,
  remove,
  getRecommendations,
  getFeatured,
  getByCategory,
  toggleFeature,
};

export default productsApi;
