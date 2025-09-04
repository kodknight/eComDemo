import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "./axios.config";
import { deconstructResponse } from "../utils/stateStore";
const ENDPOINT = "categories";

const fetch = createAsyncThunk(
  "categories/fetch",
  async ({ limit = 10, page = 0 }, thunkApi) => {
    return await deconstructResponse(axiosInstance.get, [
      `${ENDPOINT}?page=${page}&limit=${limit}`,
    ]);
  }
);

const add = createAsyncThunk(
  "categories/add",
  async ({ formData }, thunkApi) => {
    return await deconstructResponse(axiosInstance.post, [
      `${ENDPOINT}`,
      formData,
    ]);
  }
);

const remove = createAsyncThunk(
  "categories/remove",
  async (categoryId, thunkApi) => {
    return await deconstructResponse(axiosInstance.delete, [
      `${ENDPOINT}/${categoryId}`,
    ]);
  }
);
const categoriesApi = {
  fetch,
  add,
  remove,
};
export default categoriesApi;
