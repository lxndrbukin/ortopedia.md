import { type JSX } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import SectionHeader from "./SectionHeader";

const SIZE_RANGES = [
  {
    range: "18–21",
    queryRange: [18, 21],
    labelKey: "sizeShop.ranges.firstSteps",
    metaKey: "sizeShop.meta.bootsShoesSandals",
  },
  {
    range: "22–25",
    queryRange: [22, 25],
    labelKey: "sizeShop.ranges.toddlers",
    metaKey: "sizeShop.meta.allCategories",
  },
  {
    range: "26–30",
    queryRange: [26, 30],
    labelKey: "sizeShop.ranges.preschoolers",
    metaKey: "sizeShop.meta.allCategories",
  },
  {
    range: "31–35",
    queryRange: [31, 35],
    labelKey: "sizeShop.ranges.schoolAge",
    metaKey: "sizeShop.meta.allCategories",
  },
  {
    range: "36–40",
    queryRange: [36, 40],
    labelKey: "sizeShop.ranges.teens",
    metaKey: "sizeShop.meta.allCategories",
  },
] as const;

export default function SizeShop(): JSX.Element {
  const { t } = useTranslation();

  const range = (start: number, end: number, step = 1) =>
    Array.from(
      { length: Math.floor((end - start) / step) + 1 },
      (_, i) => start + i * step,
    );

  const createQuery = (queryRange: readonly number[]) => {
    return range(queryRange[0], queryRange[1])
      .map((s) => `size=${s}`)
      .join("&");
  };

  return (
    <section id="marime" className="container size-shop">
      <SectionHeader
        title={t("sizeShop.title")}
        subtitle={t("sizeShop.subtitle")}
      />
      <div className="size-grid">
        {SIZE_RANGES.map((size) => (
          <Link
            key={size.range}
            to={`/catalog?${createQuery(size.queryRange)}`}
            className="card-link size-card"
          >
            <span className="size-card-range">{size.range}</span>
            <span className="size-card-label">{t(size.labelKey)}</span>
            <span className="size-card-meta">{t(size.metaKey)}</span>
            <span className="size-card-cta">{t("sizeShop.cta")} →</span>
          </Link>
        ))}
        <a href="#" className="card-link size-card size-card-help">
          <i
            className="fa-solid fa-ruler size-card-icon"
            aria-hidden="true"
          ></i>
          <span className="size-card-label">{t("sizeShop.help.title")}</span>
          <span className="size-card-meta">{t("sizeShop.help.text")}</span>
          <span className="size-card-cta">{t("sizeShop.help.cta")} →</span>
        </a>
      </div>
    </section>
  );
}
