import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../api";
import type { BrandProps } from "../slices/types";

export const getBrands = createAsyncThunk("brands/getBrands", async () => {
  const res = await axios.get<Array<BrandProps>>(`${API_URL}/api/brands`);
  return res.data;
});

export const createBrand = createAsyncThunk(
  "brands/createBrand",
  async (name: string, { rejectWithValue }) => {
    try {
      const res = await axios.post<BrandProps>(`${API_URL}/api/brands`, {
        name,
      });
      return res.data;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);

export const updateBrand = createAsyncThunk(
  "brands/updateBrand",
  async (data: BrandProps, { rejectWithValue }) => {
    try {
      const res = await axios.put<BrandProps>(
        `${API_URL}/api/brands/${data.id}`,
        {
          name: data.name,
        },
      );
      return res.data;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);

export const deleteBrand = createAsyncThunk(
  "brands/deleteBrand",
  async (id: number, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/api/brands/${id}`);
      return id;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);
