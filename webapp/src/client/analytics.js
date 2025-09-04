import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "./axios.config";
const ENDPOINT = "analytics";

const getAll = createAsyncThunk("analytics/getall",async () => {
    try {
    const {status,data} = await axiosInstance.get(`${ENDPOINT}`);
    return {status,data};
  } catch (error) {
    const {status,data}=error.response

    return {status,data};
  }
});

const analytics = {
  getAll
};

export default analytics;
