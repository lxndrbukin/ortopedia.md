import type { Gender, Season, Sort } from "../../slices/types";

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
  size?: number;
  minPrice?: number;
  maxPrice?: number;
};

export type AuthData = {
  email: string;
  password: string;
};

export type CreateCategoryProps = {
  slug: string;
  translations: Array<{ language: string; name: string }>;
};
