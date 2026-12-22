import type { Season } from "../../slices/types";

export type PaginatedProductsParams = {
  lang: string;
  categoryId?: number;
  page?: number;
  pageSize?: number;
  excludeId?: number;
  brandId?: Array<number>;
  search?: string;
  season?: Array<Season>;
};
