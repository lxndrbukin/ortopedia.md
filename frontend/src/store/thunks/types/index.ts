export type PaginatedProductsParams = {
  lang: string;
  categoryId?: number;
  page?: number;
  pageSize?: number;
  excludeId?: number;
  brandId?: number;
  search?: string;
};
