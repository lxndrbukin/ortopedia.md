import { createSlice } from "@reduxjs/toolkit";
import { type AuthState } from "./types";
import { login } from "../thunks/auth";

const initialState: AuthState = {
  token: localStorage.getItem("token"),
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(login.fulfilled, (state, action) => {
      state.token = action.payload;
      state.error = null;
    });
    builder.addCase(login.rejected, (state, action) => {
      state.error = (action.payload as number) ?? 500;
    });
  },
});

export default authSlice.reducer;
