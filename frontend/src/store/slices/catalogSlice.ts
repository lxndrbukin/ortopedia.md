import { createSlice } from "@reduxjs/toolkit";
import type { CatalogState } from "./types";
import { getCategories } from "../thunks/categories";
import { getProducts } from "../thunks/products";

const initialState: CatalogState = {
  categories: [],
  products: {
    totalCount: 0,
    items: [],
    page: 1,
    pageSize: 0,
  },
  status: {
    categories: "idle",
    products: "idle",
  },
  error: {
    categories: null,
    products: null,
  },
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getCategories.fulfilled, (state, action) => {
      state.categories = action.payload;
      state.status.categories = "succeeded";
    });
    builder.addCase(getCategories.pending, (state) => {
      state.status.categories = "loading";
      state.error.categories = null;
    });
    builder.addCase(getCategories.rejected, (state, action) => {
      state.status.categories = "failed";
      state.error.categories = action.error.message ?? "Unknown error";
    });
    builder.addCase(getProducts.fulfilled, (state, action) => {
      state.products = action.payload;
      state.status.products = "succeeded";
    });
    builder.addCase(getProducts.pending, (state) => {
      state.status.products = "loading";
      state.error.products = null;
    });
    builder.addCase(getProducts.rejected, (state, action) => {
      state.status.products = "failed";
      state.error.products = action.error.message ?? "Unknown error";
    });
  },
});

export default catalogSlice.reducer;
