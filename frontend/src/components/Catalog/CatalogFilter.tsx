import { type JSX, useEffect } from "react";
import { type Season } from "../../store";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";
import {
  useAppDispatch,
  useAppSelector,
  getBrands,
  getSizes,
  type BrandProps,
} from "../../store";
import ortiF from "../../assets/orti-f.png";
import ortiM from "../../assets/orti-m.png";
import { SEASONS } from "../../data/site";

export default function CatalogFilter(): JSX.Element {
  const { t } = useTranslation();

  const dispatch = useAppDispatch();
  const brands = useAppSelector((state) => state.catalog.brands);
  const sizes = useAppSelector((state) => state.catalog.sizes);

  const [searchParams, setSearchParams] = useSearchParams();
  const selectedBrands = searchParams.getAll("brandId");
  const selectedSeasons = searchParams.getAll("season");
  const selectedGender = searchParams.get("gender");
  const selectedSize = searchParams.get("size");

  useEffect(() => {
    dispatch(getBrands());
    dispatch(getSizes());
  }, [dispatch]);

  const toggleBrand = (id: string) => {
    const next = new URLSearchParams(searchParams);
    if (selectedBrands.includes(id)) {
      next.delete("brandId", id);
    } else {
      next.append("brandId", id);
    }
    next.delete("page");
    setSearchParams(next);
  };

  const toggleSeason = (season: Season) => {
    const next = new URLSearchParams(searchParams);
    if (selectedSeasons.includes(season)) {
      next.delete("season", season);
    } else {
      next.append("season", season);
    }
    next.delete("page");
    setSearchParams(next);
  };

  const toggleGender = (gender: string) => {
    const next = new URLSearchParams(searchParams);
    if (selectedGender === gender) {
      next.delete("gender");
    } else {
      next.set("gender", gender);
    }
    next.delete("page");
    setSearchParams(next);
  };

  const toggleSize = (size: string) => {
    const next = new URLSearchParams(searchParams);
    if (selectedSize === size) {
      next.delete("size");
    } else {
      next.set("size", size);
    }
    next.delete("page");
    setSearchParams(next);
  };

  const genders = [
    { gender: "F", mascot: ortiF, label: t("catalog.filters.genderF") },
    { gender: "M", mascot: ortiM, label: t("catalog.filters.genderM") },
  ];

  const renderGenderSelectors = () => {
    return genders.map((g) => {
      const isActive = selectedGender === g.gender;
      return (
        <button
          key={g.gender}
          type="button"
          className={isActive ? "active" : ""}
          onClick={() => toggleGender(g.gender)}
        >
          <img src={g.mascot} alt="Orti" />
          <span>{g.label}</span>
        </button>
      );
    });
  };

  const renderBrands = (brands: Array<BrandProps>) => {
    return brands.map((brand) => {
      return (
        <li key={brand.id}>
          <label>
            <input
              type="checkbox"
              checked={selectedBrands.includes(String(brand.id))}
              onChange={() => toggleBrand(String(brand.id))}
            />
            <span>{brand.name}</span>
          </label>
        </li>
      );
    });
  };

  const renderSeasons = (seasons: Array<Season>) => {
    return seasons.map((season) => {
      return (
        <li key={season}>
          <label>
            <input
              type="checkbox"
              checked={selectedSeasons.includes(season)}
              onChange={() => toggleSeason(season)}
            />
            <span>{t(`season.${season}`)}</span>
          </label>
        </li>
      );
    });
  };

  const renderSizes = (sizes: Array<number>) => {
    return sizes.map((size) => {
      return (
        <li key={size}>
          <button
            type="button"
            className={selectedSize === String(size) ? "active" : ""}
            onClick={() => toggleSize(String(size))}
          >
            {size}
          </button>
        </li>
      );
    });
  };

  return (
    <div className="catalog-filter">
      <div className="catalog-filter-gender">
        <h4>{t("catalog.filters.gender")}</h4>
        <div className="catalog-filter-gender-options">
          {renderGenderSelectors()}
        </div>
      </div>
      <div className="catalog-filter-sizes">
        <h4>{t("catalog.filters.sizes")}</h4>
        <ul>{renderSizes(sizes)}</ul>
      </div>
      <div>
        <h4>{t("catalog.filters.brands")}</h4>
        <ul>{renderBrands(brands)}</ul>
      </div>
      <div>
        <h4>{t("catalog.filters.season")}</h4>
        <ul>{renderSeasons(SEASONS)}</ul>
      </div>
    </div>
  );
}
