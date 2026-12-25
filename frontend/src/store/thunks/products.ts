import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../api";
import type { PaginatedProductsParams } from "./types";
import type { PaginatedProducts, ProductProps } from "../slices/types";

export const getProducts = createAsyncThunk(
  "products/getProducts",
  async (params: PaginatedProductsParams) => {
    const res = await axios.get<PaginatedProducts>(`${API_URL}/api/products`, {
      params,
    });
    return res.data;
  },
);

export const getRelatedProducts = createAsyncThunk(
  "products/getRelatedProducts",
  async (params: PaginatedProductsParams) => {
    const res = await axios.get<PaginatedProducts>(`${API_URL}/api/products`, {
      params,
    });
    return res.data;
  },
);

export const getProduct = createAsyncThunk(
  "products/getProduct",
  async ({ id, lang }: { id: number; lang: string }) => {
    const res = await axios.get<ProductProps>(`${API_URL}/api/products/${id}`, {
      params: { lang },
    });
    return res.data;
  },
);

export const getSizes = createAsyncThunk("products/getSizes", async () => {
  const res = await axios.get<Array<number>>(`${API_URL}/api/products/sizes`);
  return res.data;
});

export const getPriceRange = createAsyncThunk(
  "products/getPriceRange",
  async () => {
    const res = await axios.get<{ min: number; max: number }>(
      `${API_URL}/api/products/price-range`,
    );
    return res.data;
  },
);
