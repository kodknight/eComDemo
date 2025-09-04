import { createSlice } from "@reduxjs/toolkit";
import auth from "../client/auth";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isLoading: true,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(auth.signIn.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(auth.signIn.fulfilled, (state, action) => {
        state.isLoading = false;
        const { data } = action.payload;
        state.error = null;        
        if (data.success) state.user = data.data;
        else state.error = data.error;
      })
      .addCase(auth.signUp.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(auth.signUp.fulfilled, (state, action) => {
        state.isLoading = false;
        const { data } = action.payload;
        state.error = null;

        if (data.success) state.user = data.data;
        else state.error = data.error;
      })
      .addCase(auth.signOut.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(auth.signOut.fulfilled, (state, action) => {
        state.isLoading = false;
        const { data } = action.payload;
        state.error = null;

        if (data.success) state.user = null;
        else state.error = data.error;
      })

      .addCase(auth.getProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(auth.getProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        const { data } = action.payload;
        state.error = null;

        if (data.success) state.user = data.data;
        else state.error = data.error;
      })
  },
});

export default authSlice.reducer;
