import { type JSX, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";
import { useAppDispatch, useAppSelector, getProducts } from "../store";
import SectionHeader from "../components/Static/SectionHeader";
import ProductCard from "../components/Products/ProductCard";

export default function Catalog(): JSX.Element {
  const { t } = useTranslation();

  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  const dispatch = useAppDispatch();
  const lang = useAppSelector((state) => state.system.lang);
  const products = useAppSelector((state) => state.catalog.products);
  const categories = useAppSelector((state) => state.catalog.categories);

  const selected = categories.find((c) => c.slug === category);
  const categoryId = selected?.id;
  const categoryName = selected?.name;

  useEffect(() => {
    if (category && categoryId === undefined) return;
    dispatch(getProducts({ lang, categoryId }));
  }, [dispatch, lang, categoryId, category]);

  return (
    <>
      <SectionHeader title={categoryName || t("catalog.title")} />
      <div className="products-grid">
        {products.map((product) => {
          return <ProductCard key={product.id} product={product} />;
        })}
      </div>
    </>
  );
}
