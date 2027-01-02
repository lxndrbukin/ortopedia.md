import type { Gender, Season, Sort, Language } from "../../slices/types";

export type PaginatedProductsParams = {
  lang: string;
  categoryId?: number;
  page?: number;
  pageSize?: number;
  excludeId?: number;
  brandId?: Array<number>;
  search?: string;
  season?: Array<Season>;
  gender?: Gender;
  sort?: Sort;
  size?: Array<number>;
  minPrice?: number;
  maxPrice?: number;
};

export type AuthData = {
  email: string;
  password: string;
};

export type CategoryBodyProps = {
  slug: string;
  translations: Array<{ language: string; name: string }>;
};

export type ProductSizeBody = {
  sizeFrom: number;
  sizeTo: number;
  price: number;
};

export type ProductTranslationRow = {
  language: Language;
  title: string;
  description: string | null;
};

export type ProductBodyProps = {
  season: Season | null;
  gender: Gender | null;
  brandId: number | null;
  categoryId: number;
  translations: Array<ProductTranslationRow>;
  sizes: Array<ProductSizeBody>;
};

export type GuideTranslationRow = {
  language: Language;
  title: string;
  summary: string;
  text: string;
};

export type GuideBodyProps = {
  slug: string;
  translations: Array<GuideTranslationRow>;
};
