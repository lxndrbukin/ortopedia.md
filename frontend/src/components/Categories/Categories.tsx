import { type JSX } from "react";
import { useAppSelector, type CategoryProps } from "../../store";
import { useTranslation } from "react-i18next";
import SectionHeader from "../Static/SectionHeader";
import ImagePlaceholder from "../Static/ImagePlaceholder";

interface CategoriesProps {
  categories: CategoryProps[];
}

export default function Categories({ categories }: CategoriesProps): JSX.Element {
  const status = useAppSelector((state) => state.catalog.status.categories);
  const { t } = useTranslation();

  return (
    <section className="container categories">
      <SectionHeader title={t("categories.title")} />
      {status === "failed" ? (
        <p>{t("categories.loadError")}</p>
      ) : (
        <div className="categories-grid">
          {categories.map((category) => (
            <a
              key={category.slug}
              href={`/catalog?categorie=${category.slug}`}
              className="card-link category-card"
            >
              <ImagePlaceholder
                className="category-card-image"
                iconSize={56}
                label={t("categories.imagePlaceholder")}
              />
              <span className="category-card-name">{category.name}</span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
