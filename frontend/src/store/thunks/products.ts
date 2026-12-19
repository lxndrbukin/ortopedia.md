import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../api";
import type { PaginatedProductsParams } from "./types";
import type { PaginatedProducts } from "../slices/types";

export const getProducts = createAsyncThunk(
  "products/getProducts",
  async (params: PaginatedProductsParams) => {
    const res = await axios.get<PaginatedProducts>(`${API_URL}/api/products`, {
      params,
    });
    return res.data;
  },
);
