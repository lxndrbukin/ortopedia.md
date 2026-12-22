import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../api";
import type { BrandProps } from "../slices/types";

export const getBrands = createAsyncThunk("brands/getBrands", async () => {
  const res = await axios.get<Array<BrandProps>>(`${API_URL}/api/brands`);
  return res.data;
});
