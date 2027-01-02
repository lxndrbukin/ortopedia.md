import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../api";
import type { PaginatedProductsParams, ProductBodyProps } from "./types";
import type {
  ImageProps,
  Language,
  PaginatedProducts,
  ProductProps,
} from "../slices/types";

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
  async ({ id, lang }: { id: number; lang: Language }) => {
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

export const createProduct = createAsyncThunk(
  "products/createProduct",
  async (data: ProductBodyProps, { rejectWithValue }) => {
    try {
      const res = await axios.post(`${API_URL}/api/products`, data);
      return res.data;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);

export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async (
    { id, data }: { id: number; data: ProductBodyProps },
    { rejectWithValue },
  ) => {
    try {
      const res = await axios.put(`${API_URL}/api/products/${id}`, data);
      return res.data;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id: number, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/api/products/${id}`);
      return id;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);

export const uploadProductImage = createAsyncThunk(
  "products/uploadProductImage",
  async ({ id, file }: { id: number; file: File }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await axios.post<ImageProps>(
        `${API_URL}/api/products/${id}/images`,
        formData,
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

export const deleteProductImage = createAsyncThunk(
  "products/deleteProductImage",
  async (
    { id, imageId }: { id: number; imageId: number },
    { rejectWithValue },
  ) => {
    try {
      await axios.delete(`${API_URL}/api/products/${id}/images/${imageId}`);
      return imageId;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);
