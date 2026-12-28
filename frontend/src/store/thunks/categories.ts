import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../api";
import type { CategoryProps } from "../slices/types";
import type { CategoryBodyProps } from "./types";

export const getCategories = createAsyncThunk(
  "categories/getCategories",
  async (lang: string) => {
    const res = await axios.get<Array<CategoryProps>>(
      `${API_URL}/api/categories?lang=${lang}`,
    );
    return res.data;
  },
);

export const createCategory = createAsyncThunk(
  "categories/createCategory",
  async (
    { data, lang }: { data: CategoryBodyProps; lang: string },
    { rejectWithValue },
  ) => {
    try {
      const res = await axios.post<CategoryProps>(
        `${API_URL}/api/categories`,
        data,
        {
          params: {
            lang,
          },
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

export const updateCategory = createAsyncThunk(
  "categories/updateCategory",
  async (
    { id, data, lang }: { id: number; data: CategoryBodyProps; lang: string },
    { rejectWithValue },
  ) => {
    try {
      const res = await axios.put<CategoryProps>(
        `${API_URL}/api/categories/${id}`,
        data,
        {
          params: {
            lang,
          },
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

export const deleteCategory = createAsyncThunk(
  "categories/deleteCategory",
  async (id: number, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/api/categories/${id}`);
      return id;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);

export const reorderCategories = createAsyncThunk(
  "categories/reorderCategories",
  async (
    { categoryIds }: { categoryIds: Array<number> },
    { rejectWithValue },
  ) => {
    try {
      await axios.put(`${API_URL}/api/categories/order`, { categoryIds });
      return categoryIds;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);

export const uploadCategoryImage = createAsyncThunk(
  "categories/uploadCategoryImage",
  async ({ id, file }: { id: number; file: File }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await axios.post<{ id: number; imageUrl: string }>(
        `${API_URL}/api/categories/${id}/images`,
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

export const deleteCategoryImage = createAsyncThunk(
  "categories/deleteCategoryImage",
  async (
    { id, imageId }: { id: number; imageId: number },
    { rejectWithValue },
  ) => {
    try {
      await axios.delete(`${API_URL}/api/categories/${id}/images/${imageId}`);
      return id;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);
