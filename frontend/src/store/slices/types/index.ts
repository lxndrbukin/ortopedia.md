export type Language = "en" | "ro" | "ru";
export type Status = "idle" | "loading" | "succeeded" | "failed";

export type SystemState = {
  lang: Language;
};

export type CatalogState = {
  categories: Array<CategoryProps>,
  status: {
    categories: Status,
    products: Status
  },
  error: {
    categories: string | null,
    products: string | null
  }
}

export type CategoryProps = {
  id: number;
  slug: string;
  name: string;
  images: Array<string>;
}
