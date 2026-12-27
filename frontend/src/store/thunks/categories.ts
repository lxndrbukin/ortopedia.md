import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../api";
import type { CategoryProps } from "../slices/types";
import type { CreateCategoryProps } from "./types";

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
    { data, lang }: { data: CreateCategoryProps; lang: string },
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
