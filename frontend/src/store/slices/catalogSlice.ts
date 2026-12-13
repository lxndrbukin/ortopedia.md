import { createSlice } from "@reduxjs/toolkit";
import type { CatalogState } from "./types";
import { getCategories } from "../thunks/categories";

const initialState: CatalogState = {
  categories: []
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
      }
    )
  }
});

export default catalogSlice.reducer;
