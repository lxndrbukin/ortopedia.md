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
    <Link to={`/products/${product.id}`} className="card-link product-card">
      <div className="product-card-image">
        {product.season !== null && (
          <span className="product-card-badge">
            {t(`season.${product.season}`)}
          </span>
        )}
        {product.images.length > 0 ? (
          <img alt={product.title} src={product.images[0]} />
        ) : (
          <ImagePlaceholder
            iconSize={72}
            label={t("product.imagePlaceholder")}
          />
        )}
      </div>
      <span className="product-card-meta">{product.brandName}</span>
      <span className="product-card-name">
        {t("product.model", { title: product.title })}
      </span>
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
