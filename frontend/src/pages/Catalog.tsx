import { type JSX, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";
import { useAppDispatch, useAppSelector, getProducts } from "../store";
import SectionHeader from "../components/Static/SectionHeader";
import ProductCard from "../components/Products/ProductCard";

export default function Catalog(): JSX.Element {
  const { t } = useTranslation();

  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category");
  const query = searchParams.get("q") || undefined;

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
    if (category && categoryId === undefined) return;
    dispatch(getProducts({ lang, categoryId, page, search: query }));
  }, [dispatch, lang, categoryId, category, page, query]);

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
          <button className="active" onClick={() => goToPage(page)} disabled>
            {page}
          </button>
          {end > page && <button onClick={() => goToPage(end)}>{end}</button>}
        </div>
      )}
    </div>
  );
}
