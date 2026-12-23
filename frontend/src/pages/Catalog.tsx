import { type JSX, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams, Link } from "react-router";
import {
  useAppDispatch,
  useAppSelector,
  getProducts,
  type Season,
  type Gender,
} from "../store";
import SectionHeader from "../components/Static/SectionHeader";
import ProductCard from "../components/Products/ProductCard";
import CatalogFilter from "../components/Catalog/CatalogFilter";

export default function Catalog(): JSX.Element {
  const { t } = useTranslation();

  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category");
  const query = searchParams.get("q") || undefined;
  const brandIds = searchParams.getAll("brandId");
  const brandKey = brandIds.join(",");
  const seasons = searchParams.getAll("season");
  const seasonKey = seasons.join(",");
  const gender = (searchParams.get("gender") as Gender) || undefined;

  const dispatch = useAppDispatch();
  const lang = useAppSelector((state) => state.system.lang);
  const products = useAppSelector((state) => state.catalog.products);
  const productsStatus = useAppSelector(
    (state) => state.catalog.status.products,
  );
  const categories = useAppSelector((state) => state.catalog.categories);

  const selected = categories.find((c) => c.slug === category);
  const categoryId = selected?.id;
  const categoryName = selected?.name;

  const page = Number(searchParams.get("page")) || 1;
  const totalPages = Math.ceil(products.totalCount / products.pageSize);
  let start = page - 1;
  if (start < 1) start = 1;

  let end = page + 1;
  if (end > totalPages) end = totalPages;

  useEffect(() => {
    const brandId = brandKey ? brandKey.split(",").map(Number) : [];
    const season = seasonKey ? (seasonKey.split(",") as Array<Season>) : [];
    if (category && categoryId === undefined) return;
    dispatch(
      getProducts({
        lang,
        categoryId,
        page,
        search: query,
        brandId,
        season,
        gender,
      }),
    );
  }, [
    dispatch,
    lang,
    categoryId,
    category,
    page,
    query,
    brandKey,
    seasonKey,
    gender,
  ]);

  const goToPage = (newPage: number) => {
    const next = new URLSearchParams(searchParams);
    next.set("page", String(newPage));
    setSearchParams(next);
  };

  return (
    <div className="container catalog">
      <SectionHeader
        title={
          query
            ? t("catalog.searchResults", { query })
            : categoryName || t("catalog.title")
        }
      />
      <nav className="catalog-chips">
        {categories.map((c) => (
          <Link
            key={c.slug}
            to={`/catalog?category=${c.slug}`}
            className={`chip ${c.slug === category ? "active" : ""}`}
          >
            {c.name}
          </Link>
        ))}
      </nav>
      <div className="catalog-layout">
        <aside>
          <CatalogFilter />
        </aside>
        <div>
          {productsStatus === "succeeded" && products.totalCount > 0 && (
            <p className="catalog-count">
              {t("catalog.modelsFound", { count: products.totalCount })}
            </p>
          )}
          {productsStatus === "succeeded" && products.items.length === 0 ? (
            <p>{t("catalog.noResults")}</p>
          ) : (
            <div className="products-grid">
              {products.items.map((product) => {
                return <ProductCard key={product.id} product={product} />;
              })}
            </div>
          )}
          {totalPages > 1 && (
            <div className="pagination">
              {start < page && (
                <button onClick={() => goToPage(start)}>{start}</button>
              )}
              <button
                className="active"
                onClick={() => goToPage(page)}
                disabled
              >
                {page}
              </button>
              {end > page && (
                <button onClick={() => goToPage(end)}>{end}</button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
