import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../api";
import type { PaginatedProducts } from "../slices/types";

export const getProducts = createAsyncThunk(
  "products/getProducts",
  async (lang: string) => {
    const res = await axios.get<PaginatedProducts>(
      `${API_URL}/api/products?lang=${lang}`,
    );
    return res.data;
  },
);
