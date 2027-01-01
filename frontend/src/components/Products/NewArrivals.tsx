import { type JSX } from "react";
import { useAppSelector, type ProductProps } from "../../store";
import { useTranslation } from "react-i18next";
import SectionHeader from "../Static/SectionHeader";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";

interface NewArrivalsProps {
  products: Array<ProductProps>;
}

export default function NewArrivals({
  products,
}: NewArrivalsProps): JSX.Element {
  const status = useAppSelector((state) => state.catalog.status.products);
  const { t } = useTranslation();

  return (
    <section className="container new-arrivals">
      <SectionHeader
        title={t("newArrivals.title")}
        link={{ href: "/catalog", label: t("newArrivals.viewAll") }}
      />
      <div className="products-grid">
        {status === "loading" || status === "idle"
          ? Array.from({ length: 8 }, (_, index) => (
              <ProductCardSkeleton key={index} />
            ))
          : products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </div>
    </section>
  );
}
