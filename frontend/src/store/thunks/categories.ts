import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../api";
import type { CategoryProps } from "../slices/types";

export const getCategories = createAsyncThunk(
  "categories/getCategories",
  async (lang: string) => {
    const res = await axios.get<Array<CategoryProps>>(
      `${API_URL}/api/categories?lang=${lang}`,
    );
    return res.data;
  },
);
