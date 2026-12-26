import { createSlice } from "@reduxjs/toolkit";
import { type AuthState } from "./types";
import { login, getMe } from "../thunks/auth";

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem("token"),
  error: null,
  status: {
    auth: "idle",
    user: "idle",
  },
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(login.fulfilled, (state, action) => {
      state.token = action.payload;
      state.error = null;
      state.status.auth = "succeeded";
    });
    builder.addCase(login.rejected, (state, action) => {
      state.error = (action.payload as number) ?? 500;
      state.status.auth = "failed";
    });
    builder.addCase(login.pending, (state) => {
      state.status.auth = "loading";
    });
    builder.addCase(getMe.fulfilled, (state, action) => {
      state.user = action.payload;
      state.status.user = "succeeded";
    });
    builder.addCase(getMe.rejected, (state) => {
      state.token = null;
      state.user = null;
      state.status.user = "failed";
    });
    builder.addCase(getMe.pending, (state) => {
      state.status.user = "loading";
    });
  },
});

export default authSlice.reducer;
export const { logout } = authSlice.actions;
