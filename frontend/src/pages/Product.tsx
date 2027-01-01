import { type JSX, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router";
import {
  getProduct,
  getRelatedProducts,
  useAppDispatch,
  useAppSelector,
  type ProductProps,
} from "../store";
import ImagePlaceholder from "../components/Static/ImagePlaceholder";
import ProductSkeleton from "../components/Products/ProductSkeleton";
import ortiF from "../assets/orti-f.png";
import ortiM from "../assets/orti-m.png";
import { STORES } from "../data/site";
import type { Store } from "../types";
import { getHour } from "../helpers";
import ProductCard from "../components/Products/ProductCard";

function ProductDetails(): JSX.Element {
  const { id } = useParams();
  const { t } = useTranslation();

  const [price, setPrice] = useState<number | null>(null);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const dispatch = useAppDispatch();
  const product = useAppSelector((state) => state.catalog.product);
  const relatedProducts = useAppSelector(
    (state) => state.catalog.relatedProducts,
  );
  const lang = useAppSelector((state) => state.system.lang);
  const status = useAppSelector((state) => state.catalog.status.product);

  const brandId = product?.brandId;
  const productId = product?.id;

  useEffect(() => {
    dispatch(getProduct({ id: Number(id), lang }));
  }, [dispatch, id, lang]);

  useEffect(() => {
    if (!brandId || !productId) return;
    dispatch(
      getRelatedProducts({
        lang,
        pageSize: 4,
        brandId: [brandId],
        excludeId: productId,
      }),
    );
  }, [dispatch, lang, brandId, productId]);

  if (status === "failed") {
    return (
      <div className="container product-page-error">
        <p>{t("product.loadError")}</p>
        <Link to="/catalog">{t("product.backToCatalog")}</Link>
      </div>
    );
  }

  if (!product) return <ProductSkeleton />;

  const first = product.sizes[0];
  const last = product.sizes[product.sizes.length - 1];
  const minPrice = first?.price;
  const maxPrice = last?.price;

  const sizeRange = (start: number, end: number, step = 1) => {
    if (end === undefined) [end, start] = [start, 0];
    return Array.from(
      { length: Math.ceil((end - start) / step) + 1 },
      (_, i) => start + i * step,
    );
  };

  const setSelectedPrice = (size: number) => {
    const selected = product.sizes.find(
      (s) => s.sizeFrom <= size && size <= s.sizeTo,
    );
    if (selected) setPrice(selected.price);
  };

  const renderImages = (urls: Array<string>) => {
    if (urls.length === 1) return;
    return urls.map((url, i) => {
      return (
        <img
          key={i}
          onClick={() => setSelectedImg(url)}
          className={`product-card-image ${selectedImg === url && "active"}`}
          src={url}
          alt={product.title}
        />
      );
    });
  };

  const renderSizes = (sizeRange: Array<number>) => {
    return sizeRange.map((s, i) => {
      return (
        <button
          className={s === selectedSize ? "active" : ""}
          onClick={() => {
            setSelectedSize(s);
            setSelectedPrice(s);
          }}
          key={i}
        >
          {s}
        </button>
      );
    });
  };

  const renderStores = (stores: Array<Store>) => {
    const hour = getHour();

    return stores.map((store) => {
      const isOpen = hour >= store.openHour && hour < store.closeHour;
      return (
        <div key={store.name} className="product-page-info-store">
          <div className="store-details">
            <b>{store.name}</b>
            <span>
              {t("stores.place", { floor: store.floor, unit: store.unit })} ·{" "}
              {store.hours}
            </span>
          </div>
          <span className={isOpen ? "open" : "closed"}>
            {isOpen ? t("stores.open") : t("stores.closed")}
          </span>
        </div>
      );
    });
  };

  const renderRelatedProducts = (products: Array<ProductProps>) => {
    return products.map((product) => {
      return <ProductCard key={product.id} product={product} />;
    });
  };

  let priceLabel: string;
  if (price) {
    priceLabel = t("product.price", { price });
  } else if (minPrice === maxPrice) {
    priceLabel = t("product.price", { price: minPrice });
  } else {
    priceLabel = t("product.priceRange", { min: minPrice, max: maxPrice });
  }

  return (
    <div className="product-page">
      <div className="container">
        <section className="product-page-top">
          <div className="product-page-images">
            {product.images.length > 0 ? (
              <img
                className="product-card-image"
                src={selectedImg ?? product.images[0]}
                alt={product.title}
              />
            ) : (
              <ImagePlaceholder
                className="product-card-image"
                label={t("product.imagePlaceholder")}
              />
            )}
            <div className="product-card-image-list">
              {product.images.length > 0 ? (
                renderImages(product.images)
              ) : (
                <>
                  <ImagePlaceholder
                    className="product-card-image"
                    label={t("product.imagePlaceholder")}
                  />
                  <ImagePlaceholder
                    className="product-card-image"
                    label={t("product.imagePlaceholder")}
                  />
                  <ImagePlaceholder
                    className="product-card-image"
                    label={t("product.imagePlaceholder")}
                  />
                  <ImagePlaceholder
                    className="product-card-image"
                    label={t("product.imagePlaceholder")}
                  />
                </>
              )}
            </div>
          </div>
          <div className="product-page-info">
            <div className="product-page-info-badges">
              {product.season !== null && (
                <span className="product-page-info-badge">
                  {t(`season.${product.season}`)}
                </span>
              )}
              {product.brandName !== null && (
                <span className="product-page-info-badge">
                  {product.brandName}
                </span>
              )}
            </div>
            <h1 className="product-page-info-title">
              {t("product.model", { title: product.title })}
            </h1>
            {product.sizes.length > 0 && (
              <h2 className="product-page-info-price">{priceLabel}</h2>
            )}
            {product.sizes.length > 0 && (
              <div className="product-page-info-sizes">
                <span className="product-page-info-size-selected">
                  {selectedSize
                    ? t("product.size", { size: selectedSize })
                    : t("product.selectSize")}
                </span>
                <div className="product-page-info-size-list">
                  {renderSizes(
                    product.sizes.flatMap((s) =>
                      sizeRange(s.sizeFrom, s.sizeTo),
                    ),
                  )}
                </div>
              </div>
            )}
            <div className="product-page-info-tip">
              <div className="product-page-info-tip-orti">
                {product.gender ? (
                  <img
                    src={product.gender === "F" ? ortiF : ortiM}
                    alt="Orti"
                  />
                ) : (
                  <>
                    <img src={ortiF} alt="Orti" />
                    <img src={ortiM} alt="Orti" />
                  </>
                )}
              </div>
              <div className="product-page-info-tip-text">
                <h4>{t("product.ortiRecommends")}</h4>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Sapiente quasi!
                </p>
              </div>
            </div>
            <div className="product-page-info-stores">
              <span className="stores-list-header">
                {t("stores.listTitle")}
              </span>
              <div className="stores-list">{renderStores(STORES)}</div>
            </div>
          </div>
        </section>
      </div>
      <section className="product-page-bottom">
        <div className="container">
          <div className="product-page-description">
            <h2>{t("product.description")}</h2>
            <p>{product.description}</p>
          </div>
          <div className="product-page-characteristics">
            <h2>{t("product.characteristics")}</h2>
            <dl>
              <dt>{t("product.brand")}</dt>
              <dd>{product.brandName}</dd>
              {product.sizes.length > 0 && (
                <>
                  <dt>{t("product.sizesLabel")}</dt>
                  <dd>
                    {product.sizes
                      .map((s) => `${s.sizeFrom}-${s.sizeTo}`)
                      .join(", ")}
                  </dd>
                </>
              )}

              {product.season !== null && (
                <>
                  <dt>{t("product.seasonLabel")}</dt>
                  <dd>{t(`season.${product.season}`)}</dd>
                </>
              )}
            </dl>
          </div>
        </div>
      </section>
      {relatedProducts.length > 0 && (
        <section className="container product-page-other-products">
          <h2>{t("product.relatedTitle", { brand: product.brandName })}</h2>
          <div className="product-page-related-list products-grid">
            {renderRelatedProducts(relatedProducts)}
          </div>
        </section>
      )}
    </div>
  );
}

export default function Product(): JSX.Element {
  const { id } = useParams();
  return <ProductDetails key={id} />;
}
