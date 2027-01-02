import { createSlice } from "@reduxjs/toolkit";
import type { GuidesState } from "./types";
import { getGuides, getGuide, deleteGuide } from "../thunks/guides";

const initialState: GuidesState = {
  guides: [],
  guide: null,
  status: {
    guides: "idle",
    guide: "idle",
  },
};

const guidesSlice = createSlice({
  name: "guides",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getGuides.fulfilled, (state, action) => {
      state.guides = action.payload;
      state.status.guides = "succeeded";
    });
    builder.addCase(getGuides.pending, (state) => {
      state.status.guides = "loading";
    });
    builder.addCase(getGuides.rejected, (state) => {
      state.status.guides = "failed";
    });
    builder.addCase(getGuide.fulfilled, (state, action) => {
      state.guide = action.payload;
      state.status.guide = "succeeded";
    });
    builder.addCase(getGuide.pending, (state) => {
      state.status.guide = "loading";
    });
    builder.addCase(getGuide.rejected, (state) => {
      state.status.guide = "failed";
    });
    builder.addCase(deleteGuide.fulfilled, (state, action) => {
      state.guides = state.guides.filter(
        (guide) => guide.id !== action.payload,
      );
      state.status.guides = "succeeded";
    });
  },
});

export default guidesSlice.reducer;
