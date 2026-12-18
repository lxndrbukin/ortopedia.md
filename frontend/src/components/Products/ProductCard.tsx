import { type JSX } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import ImagePlaceholder from "../Static/ImagePlaceholder";
import type { ProductProps } from "../../store";

interface ProductCardProps {
  product: ProductProps;
}

export default function ProductCard({
  product,
}: ProductCardProps): JSX.Element {
  const { t } = useTranslation();

  const first = product.sizes[0];
  const last = product.sizes[product.sizes.length - 1];

  return (
    <Link to={`/product/${product.id}`} className="card-link product-card">
      <ImagePlaceholder
        className="product-card-image"
        iconSize={72}
        label={t("product.imagePlaceholder")}
      >
        {product.season !== null && (
          <span className="product-card-badge">
            {t(`season.${product.season}`)}
          </span>
        )}
      </ImagePlaceholder>
      <span className="product-card-meta">{product.brandName}</span>
      <span className="product-card-name">{product.title}</span>
      <span className="product-card-footer">
        {product.sizes.length > 0 && (
          <span className="product-card-sizes">
            {t("product.sizes", { sizes: `${first.sizeFrom}-${last.sizeTo}` })}
          </span>
        )}
        {product.minPrice !== null && (
          <span className="product-card-price">
            {t("product.priceFrom", { price: product.minPrice })}
          </span>
        )}
      </span>
    </Link>
  );
}
