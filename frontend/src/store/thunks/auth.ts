import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../api";
import type { AuthData } from "./types";
import type { UserProps } from "../slices/types";

export const login = createAsyncThunk(
  "auth/login",
  async (data: AuthData, { rejectWithValue }) => {
    try {
      const res = await axios.post<{ token: string }>(
        `${API_URL}/api/auth/login`,
        data,
      );
      localStorage.setItem("token", res.data.token);
      return res.data.token;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);

export const getMe = createAsyncThunk("auth/getMe", async () => {
  try {
    const res = await axios.get<UserProps>(`${API_URL}/api/auth/me`);
    return res.data;
  } catch (err) {
    localStorage.removeItem("token");
    throw err;
  }
});
