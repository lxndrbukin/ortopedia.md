import { createSlice } from "@reduxjs/toolkit";
import type { CatalogState } from "./types";
import {
  createCategory,
  deleteCategory,
  getCategories,
  reorderCategories,
  updateCategory,
  uploadCategoryImage,
} from "../thunks/categories";
import {
  getProducts,
  getProduct,
  getRelatedProducts,
  getSizes,
  getPriceRange,
  deleteProduct,
} from "../thunks/products";
import {
  getBrands,
  createBrand,
  deleteBrand,
  updateBrand,
} from "../thunks/brands";

const initialState: CatalogState = {
  categories: [],
  products: {
    totalCount: 0,
    items: [],
    page: 1,
    pageSize: 0,
  },
  relatedProducts: [],
  brands: [],
  product: null,
  sizes: [],
  priceRange: {
    min: null,
    max: null,
  },
  status: {
    categories: "idle",
    products: "idle",
    product: "idle",
    brands: "idle",
    relatedProducts: "idle",
  },
  error: {
    categories: null,
    products: null,
    product: null,
    brands: null,
    relatedProducts: null,
  },
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getBrands.fulfilled, (state, action) => {
      state.brands = action.payload;
      state.status.brands = "succeeded";
    });
    builder.addCase(getBrands.pending, (state) => {
      state.status.brands = "loading";
      state.error.brands = null;
    });
    builder.addCase(getBrands.rejected, (state, action) => {
      state.status.brands = "failed";
      state.error.brands = action.error.message ?? "Unknown error";
    });
    builder.addCase(createBrand.fulfilled, (state, action) => {
      state.brands.push(action.payload);
    });
    builder.addCase(updateBrand.fulfilled, (state, action) => {
      const updated = state.brands.map((brand) => {
        return brand.id === action.payload.id
          ? { ...brand, name: action.payload.name }
          : brand;
      });
      state.brands = updated;
    });
    builder.addCase(deleteBrand.fulfilled, (state, action) => {
      state.brands = state.brands.filter((b) => b.id !== action.payload);
    });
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
    builder.addCase(createCategory.fulfilled, (state, action) => {
      state.categories.push(action.payload);
    });
    builder.addCase(updateCategory.fulfilled, (state, action) => {
      const updated = state.categories.map((cat) => {
        return cat.id === action.payload.id
          ? { ...cat, ...action.payload }
          : cat;
      });
      state.categories = updated;
    });
    builder.addCase(deleteCategory.fulfilled, (state, action) => {
      state.categories = state.categories.filter(
        (cat) => cat.id !== action.payload,
      );
    });
    builder.addCase(reorderCategories.fulfilled, (state, action) => {
      state.categories.sort(
        (a, b) => action.payload.indexOf(a.id) - action.payload.indexOf(b.id),
      );
    });
    builder.addCase(uploadCategoryImage.fulfilled, (state, action) => {
      const updated = state.categories.map((cat) => {
        return cat.id === action.meta.arg.id
          ? { ...cat, images: [action.payload.imageUrl] }
          : cat;
      });
      state.categories = updated;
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
    builder.addCase(getRelatedProducts.fulfilled, (state, action) => {
      state.relatedProducts = action.payload.items;
      state.status.relatedProducts = "succeeded";
    });
    builder.addCase(getRelatedProducts.pending, (state) => {
      state.status.relatedProducts = "loading";
      state.error.relatedProducts = null;
    });
    builder.addCase(getRelatedProducts.rejected, (state, action) => {
      state.status.relatedProducts = "failed";
      state.error.relatedProducts = action.error.message ?? "Unknown error";
    });
    builder.addCase(getProduct.fulfilled, (state, action) => {
      state.product = action.payload;
      state.status.product = "succeeded";
    });
    builder.addCase(getProduct.pending, (state) => {
      state.status.product = "loading";
      state.error.product = null;
      state.product = null;
      state.relatedProducts = [];
    });
    builder.addCase(getProduct.rejected, (state, action) => {
      state.status.product = "failed";
      state.error.product = action.error.message ?? "Unknown error";
    });
    builder.addCase(deleteProduct.fulfilled, (state, action) => {
      state.products.items = state.products.items.filter(
        (product) => product.id !== action.payload,
      );
    });
    builder.addCase(getSizes.fulfilled, (state, action) => {
      state.sizes = action.payload;
    });
    builder.addCase(getPriceRange.fulfilled, (state, action) => {
      state.priceRange = action.payload;
    });
  },
});

export default catalogSlice.reducer;
