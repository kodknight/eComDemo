import { createSlice } from "@reduxjs/toolkit";
import analytics from "../client/analytics";
const analyticsSlice = createSlice({
  name: "analytics",
  initialState: {
    isLoading: true,
    error: null,
    aggAnalytics: [],
    dailyAnalytics: [],
  },
    reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(analytics.getAll.pending, (state) => {
        if (state.error) state.error = null;
      })
      .addCase(analytics.getAll.fulfilled, (state, action) => {
        const { status, data } = action.payload;
        if (data.success) {

          state.aggAnalytics = data.data.agg_analytics;
          state.dailyAnalytics = data.data.daily_analytics;
        } else {
          state.error = data;
        }
        state.isLoading = false;
      });
  },
});

export default analyticsSlice.reducer;
