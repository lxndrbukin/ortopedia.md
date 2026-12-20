import { type JSX } from "react";

export default function ProductSkeleton(): JSX.Element {
  return (
    <div className="product-page">
      <div className="container">
        <section className="product-page-top">
          <div className="product-page-images">
            <div className="product-card-image skeleton" />
            <div className="product-card-image-list">
              {Array.from({ length: 4 }, (_, i) => (
                <div key={i} className="product-card-image skeleton" />
              ))}
            </div>
          </div>
          <div className="product-page-info">
            <div className="skeleton skeleton-badge" />
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-price" />
            <div className="product-page-info-sizes">
              <div className="skeleton skeleton-text" />
              <div className="product-page-info-size-list">
                {Array.from({ length: 5 }, (_, i) => (
                  <div key={i} className="skeleton skeleton-size" />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
