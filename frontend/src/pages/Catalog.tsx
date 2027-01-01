import { type JSX, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams, Link } from "react-router";
import {
  useAppDispatch,
  useAppSelector,
  getProducts,
  type Season,
  type Gender,
  type Sort,
} from "../store";
import SectionHeader from "../components/Static/SectionHeader";
import ProductCard from "../components/Products/ProductCard";
import CatalogFilter from "../components/Catalog/CatalogFilter";

type ActiveFilter = { key: string; value: string; label: string };

const SORTS: Array<Sort> = ["newest", "price-asc", "price-desc"];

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
  const sort = (searchParams.get("sort") as Sort) || undefined;
  const sizes = searchParams.getAll("size");
  const sizeKey = sizes.join(",");
  const minPrice = Number(searchParams.get("minPrice")) || undefined;
  const maxPrice = Number(searchParams.get("maxPrice")) || undefined;

  const dispatch = useAppDispatch();
  const lang = useAppSelector((state) => state.system.lang);
  const products = useAppSelector((state) => state.catalog.products);
  const brands = useAppSelector((state) => state.catalog.brands);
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
    const productSize = sizeKey ? sizeKey.split(",").map(Number) : [];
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
        sort,
        size: productSize,
        minPrice,
        maxPrice,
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
    sort,
    sizeKey,
    minPrice,
    maxPrice,
  ]);

  const activeFilters: Array<ActiveFilter> = [];
  brandIds.forEach((id) => {
    const brand = brands.find((b) => String(b.id) === id);
    activeFilters.push({
      key: "brandId",
      value: id,
      label: brand?.name ?? id,
    });
  });
  seasons.forEach((s) => {
    activeFilters.push({
      key: "season",
      value: s,
      label: t(`season.${s as Season}`),
    });
  });
  if (gender) {
    activeFilters.push({
      key: "gender",
      value: gender,
      label: t(`catalog.filters.gender${gender}`),
    });
  }
  sizes.forEach((size) => {
    activeFilters.push({
      key: "size",
      value: size,
      label: t("catalog.filters.sizeChip", { size }),
    });
  });
  if (minPrice && maxPrice) {
    activeFilters.push({
      key: "priceRange",
      value: `${minPrice}-${maxPrice}`,
      label: t("product.priceRange", { min: minPrice, max: maxPrice }),
    });
  }

  const goToPage = (newPage: number) => {
    const next = new URLSearchParams(searchParams);
    next.set("page", String(newPage));
    setSearchParams(next);
  };

  const setSort = (sort: string) => {
    const next = new URLSearchParams(searchParams);
    next.set("sort", sort);
    next.delete("page");
    setSearchParams(next);
  };

  const removeFilter = (filter: ActiveFilter) => {
    const next = new URLSearchParams(searchParams);
    if (filter.key === "priceRange") {
      next.delete("minPrice");
      next.delete("maxPrice");
    }
    next.delete(filter.key, filter.value);
    next.delete("page");
    setSearchParams(next);
  };

  const clearFilters = () => {
    const next = new URLSearchParams(searchParams);
    next.delete("minPrice");
    next.delete("maxPrice");
    next.delete("brandId");
    next.delete("season");
    next.delete("gender");
    next.delete("page");
    next.delete("size");
    setSearchParams(next);
  };

  const renderFilterChips = (filters: Array<ActiveFilter>) => {
    return filters.map((f) => {
      return (
        <li key={`${f.key}-${f.value}`}>
          <button type="button" onClick={() => removeFilter(f)}>
            {f.label}
          </button>
        </li>
      );
    });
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
        <Link to="/catalog" className={`chip ${!category ? "active" : ""}`}>
          {t("catalog.allCategories")}
        </Link>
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
          <div className="catalog-top-line">
            {products.totalCount > 0 && (
              <span className="catalog-count">
                {t("catalog.modelsFound", { count: products.totalCount })}
              </span>
            )}
            <label className="catalog-sort">
              <span>{t("catalog.sort.label")}</span>
              <select
                value={sort ?? "newest"}
                onChange={(e) => setSort(e.target.value)}
              >
                {SORTS.map((s) => (
                  <option key={s} value={s}>
                    {t(`catalog.sort.${s}`)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="catalog-active-filters">
            {activeFilters.length > 0 && (
              <>
                <span>{t("catalog.filters.active")}:</span>
                <ul>{renderFilterChips(activeFilters)}</ul>
                <button
                  onClick={clearFilters}
                  className="catalog-clear-filters"
                >
                  {t("catalog.filters.clearAll")}
                </button>
              </>
            )}
          </div>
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
