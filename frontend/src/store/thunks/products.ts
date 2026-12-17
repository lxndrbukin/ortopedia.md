import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../api";
import type { PaginatedProducts } from "../slices/types";

export const getProducts = createAsyncThunk(
  "products/getProducts",
  async ({ lang, categoryId }: { lang: string; categoryId?: number }) => {
    const res = await axios.get<PaginatedProducts>(`${API_URL}/api/products`, {
      params: { lang, categoryId },
    });
    return res.data;
  },
);
