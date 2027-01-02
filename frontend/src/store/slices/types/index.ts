import type { GuideTranslationRow } from "../../thunks/types";

export type Language = "en" | "ro" | "ru";
export type Status = "idle" | "loading" | "succeeded" | "failed";
export type Season = "winter" | "autumn-spring" | "summer";
export type Gender = "F" | "M";
export type Sort = "newest" | "price-asc" | "price-desc";
export type PriceRange = { min: number | null; max: number | null };

export type SystemState = {
  lang: Language;
};

export type AuthState = {
  user: UserProps | null;
  token: string | null;
  error: number | null;
  status: {
    auth: Status;
    user: Status;
  };
};

export type UserProps = {
  id: number;
  email: string;
  role: string;
};

export type CatalogState = {
  categories: Array<CategoryProps>;
  products: PaginatedProducts;
  relatedProducts: Array<ProductProps>;
  brands: Array<BrandProps>;
  product: ProductProps | null;
  sizes: Array<number>;
  priceRange: {
    min: number | null;
    max: number | null;
  };
  status: {
    categories: Status;
    products: Status;
    relatedProducts: Status;
    brands: Status;
    product: Status;
  };
  error: {
    categories: string | null;
    products: string | null;
    relatedProducts: string | null;
    brands: string | null;
    product: string | null;
  };
};

export type CategoryProps = {
  id: number;
  slug: string;
  name: string;
  images: Array<string>;
};

export type ImageProps = {
  id: number;
  imageUrl: string;
};

export type CategoryEditProps = {
  id: number;
  slug: string;
  translations: Array<{ language: string; name: string }>;
  images: Array<{ id: number; imageUrl: string }>;
};

export type ProductEditProps = {
  id: number;
  categoryId: number;
  brandId: number | null;
  season: Season | null;
  gender: Gender | null;
  translations: Array<ProductTranslation>;
  sizes: Array<ProductSize>;
  images: Array<{ id: number; imageUrl: string }>;
};

export type ProductProps = {
  id: number;
  minPrice: number | null;
  sizes: Array<ProductSize>;
  categoryId: number;
  categoryName: string;
  season: Season | null;
  brandId: number | null;
  brandName: string | null;
  gender: Gender | null;
  images: Array<string>;
  title: string;
  description: string | null;
};

export type BrandProps = {
  id: number;
  name: string;
};

export type PaginatedProducts = {
  items: Array<ProductProps>;
  totalCount: number;
  page: number;
  pageSize: number;
};

export type ProductSize = {
  sizeFrom: number;
  sizeTo: number;
  price: number;
};

export type ProductTranslation = {
  language: Language;
  title: string;
  description: string | null;
};

export type GuidesState = {
  guides: Array<GuideProps>;
  guide: GuideProps | null;
  status: {
    guides: Status;
    guide: Status;
  };
};

export type GuideProps = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  text: string;
  images: Array<string>;
};

export type GuideEditProps = {
  id: number;
  order: number;
  slug: string;
  translations: Array<GuideTranslationRow>;
  images: Array<ImageProps>;
};
