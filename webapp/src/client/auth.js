import axiosInstance from "./axios.config";

import { createAsyncThunk } from "@reduxjs/toolkit";
const ENDPOINT = "auth";

const getProfile = createAsyncThunk("auth/getProfile", async () => {
  try {
    const {status,data} = await axiosInstance.get(`${ENDPOINT}/profile`);
    return {status,data};
  } catch (error) {
    const {status,data}=error.response

    return {status,data};
  }
});

const signUp = createAsyncThunk("auth/signUp", async (payload) => {
  try {
    const {status,data} = await axiosInstance.post(`${ENDPOINT}/signup`, {
      name: payload.fullName,
      email: payload.email,
      password: payload.password,
      confirm_password: payload.confirmPassword,
    });
    return {status,data};
  } catch (error) {
    const {status,data}=error.response

    return {status,data};
  }
});

const signIn = createAsyncThunk("auth/signIn", async (payload) => {
  try {
    const {status,data} = await axiosInstance.post(`${ENDPOINT}/login`, payload);
    return {status,data};
  } catch (error) {
    const {status,data}=error.response

    return {status,data};
  }
});

const signOut = createAsyncThunk("auth/signOut", async () => {
  try {
    const {status,data} = await axiosInstance.post(`${ENDPOINT}/logout`);
    return {status,data};
  } catch (error) {
    const {status,data}=error.response
    return {status,data};
  }
});

const refreshToken = async () => {
  try {    
    const refreshTokenRes = await axiosInstance.post(`${ENDPOINT}/refresh`);
    return refreshTokenRes;
  } catch (error) {
    return error.response;
  }
};

const auth = {
  getProfile,
  signUp,
  signIn,
  signOut,
  refreshToken,
};

export default auth;
