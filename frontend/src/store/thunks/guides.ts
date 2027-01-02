import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../api";
import type { GuideBodyProps } from "./types";
import type { ImageProps, GuideProps, Language } from "../slices/types";

export const getGuides = createAsyncThunk(
  "guides/getGuides",
  async (lang: Language, { rejectWithValue }) => {
    try {
      const res = await axios.get<Array<GuideProps>>(`${API_URL}/api/guides`, {
        params: { lang },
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

export const getGuide = createAsyncThunk(
  "guides/getGuide",
  async (
    { slug, lang }: { slug: string; lang: Language },
    { rejectWithValue },
  ) => {
    try {
      const res = await axios.get<GuideProps>(`${API_URL}/api/guides/${slug}`, {
        params: { lang },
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

export const createGuide = createAsyncThunk(
  "guides/createGuide",
  async (data: GuideBodyProps, { rejectWithValue }) => {
    try {
      const res = await axios.post<GuideProps>(`${API_URL}/api/guides`, data);
      return res.data;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);

export const updateGuide = createAsyncThunk(
  "guides/updateGuide",
  async (
    { id, data }: { id: number; data: GuideBodyProps },
    { rejectWithValue },
  ) => {
    try {
      const res = await axios.put<GuideProps>(
        `${API_URL}/api/guides/${id}`,
        data,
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

export const deleteGuide = createAsyncThunk(
  "guides/deleteGuide",
  async (id: number, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/api/guides/${id}`);
      return id;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);

export const uploadGuideImage = createAsyncThunk(
  "guides/uploadGuideImage",
  async ({ id, file }: { id: number; file: File }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await axios.post<ImageProps>(
        `${API_URL}/api/guides/${id}/images`,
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

export const deleteGuideImage = createAsyncThunk(
  "guides/deleteGuideImage",
  async (
    { id, imageId }: { id: number; imageId: number },
    { rejectWithValue },
  ) => {
    try {
      await axios.delete(`${API_URL}/api/guides/${id}/images/${imageId}`);
      return imageId;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        return rejectWithValue(err.response.status);
      }
      throw err;
    }
  },
);
