import { createSlice } from "@reduxjs/toolkit";
import type { CatalogState } from "./types";
import { getCategories } from "../thunks/categories";

const initialState: CatalogState = {
  categories: [],
  status: {
    categories: "idle",
    products: "idle"
  },
  error: {
    categories: null,
    products: null
  }
}

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(
      getCategories.fulfilled,
      (
        state,
        action
      ) => {
        state.categories = action.payload;
        state.status.categories = "succeeded";
      }
    )
    builder.addCase(
      getCategories.pending,
      (
        state
      ) => {
        state.status.categories = "loading";
        state.error.categories = null;
      }
    )
    builder.addCase(
      getCategories.rejected,
      (
        state,
        action
      ) => {
        state.status.categories = "failed";
        state.error.categories = action.error.message ?? "Unknown error";
      }
    )
  }
});

export default catalogSlice.reducer;
