export type Language = "en" | "ro" | "ru";

export type SystemState = {
  lang: Language;
};

export type CatalogState = {
  categories: Array<CategoryProps>
}

export type CategoryProps = {
  id: number;
  slug: string;
  name: string;
  images: Array<string>;
}
