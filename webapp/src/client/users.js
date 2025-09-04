import axiosInstance from "./axios.config";

import { createAsyncThunk } from "@reduxjs/toolkit";
const ENDPOINT = "users";

const fetch = createAsyncThunk(
  "auth/fetch",
  async ({ page = 0, limit = 10 }) => {
    try {
      const { status, data } = await axiosInstance.get(
        `${ENDPOINT}?page=${page}&limit=${limit}`
      );
      return { status, data };
    } catch (error) {
      const { status, data } = error.response;

      return { status, data };
    }
  }
);

const getRoles = createAsyncThunk(
  "auth/roles",
  async () => {
    try {
      const { status, data } = await axiosInstance.get(
        `${ENDPOINT}/roles`
      );
      return { status, data };
    } catch (error) {
      const { status, data } = error.response;

      return { status, data };
    }
  }
);

const updateRole = createAsyncThunk(
  "auth/updateRole",
  async ({userId,newRole}) => {
    
    try {
      const { status, data } = await axiosInstance.patch(
        `${ENDPOINT}/roles`,{user_id:userId,role:newRole}
      );
      return { status, data };
    } catch (error) {
      const { status, data } = error.response;

      return { status, data };
    }
  }
);

const updatePassword = createAsyncThunk(
  "auth/password",
  async ({userId,newPassword}) => {
    try {
      const { status, data } = await axiosInstance.patch(
        `${ENDPOINT}/password`,{user_id:userId,password:newPassword}
      );
      return { status, data };
    } catch (error) {
      const { status, data } = error.response;

      return { status, data };
    }
  }
);

const users = {
  fetch,
  getRoles,
  updateRole,
  updatePassword
};

export default users;
