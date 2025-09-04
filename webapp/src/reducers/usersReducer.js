import { createSlice } from "@reduxjs/toolkit";
import users from "../client/users";
import { whileFulfilling, whilePending } from "../utils/stateStore";
import { RequestStatus } from "../utils/requestEnum";

const usersSlice = createSlice({
  name: "users",
  initialState: {
    fetch: {
      data: null,
      status: RequestStatus.IDLE,
      error: null,
    },
    roles: {
      data: null,
      status: RequestStatus.IDLE,
      error: null,
    },
    role: {
      data: null,
      status: RequestStatus.IDLE,
      error: null,
    },
    password: {
      data: null,
      status: RequestStatus.IDLE,
      error: null,
    },
    
  },
  reducers: {
    clearUsersData: (state, action) => {
      state["fetch"].data = null;
    },
    clearRolesData: (state, action) => {
      state["roles"].data = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(users.fetch.pending, whilePending("fetch"))
      .addCase(users.fetch.fulfilled, whileFulfilling("fetch"))

      .addCase(users.getRoles.pending, whilePending("roles"))
      .addCase(users.getRoles.fulfilled, whileFulfilling("roles"))


      .addCase(users.updateRole.pending, whilePending("role"))
      .addCase(users.updateRole.fulfilled, whileFulfilling("role"))

      .addCase(users.updatePassword.pending, whilePending("password"))
      .addCase(users.updatePassword.fulfilled, whileFulfilling("password"))
  },
});
export const { clearRolesData, clearUsersData } = usersSlice.actions;

export default usersSlice.reducer;
