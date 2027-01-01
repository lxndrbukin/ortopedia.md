import type { JSX } from "react";

export default function ProductCardSkeleton(): JSX.Element {
  return (
    <div className="product-card">
      <div className="product-card-image skeleton" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line" />
    </div>
  );
}
