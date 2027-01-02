import { configureStore } from "@reduxjs/toolkit";
import system from "./slices/systemSlice";
import auth from "./slices/authSlice";
import catalog from "./slices/catalogSlice";
import guides from "./slices/guidesSlice";

export const store = configureStore({
  reducer: {
    system,
    auth,
    catalog,
    guides,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export * from "./slices/types";
export * from "./slices/systemSlice";
export * from "./slices/catalogSlice";
export * from "./slices/authSlice";
export * from "./slices/guidesSlice";

export * from "./thunks/categories";
export * from "./thunks/products";
export * from "./thunks/brands";
export * from "./thunks/auth";
export * from "./thunks/guides";
export * from "./thunks/types";

export * from "./hooks";
