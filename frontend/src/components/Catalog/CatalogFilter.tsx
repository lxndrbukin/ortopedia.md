import { type JSX, useEffect } from "react";
import { type Season } from "../../store";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";
import {
  useAppDispatch,
  useAppSelector,
  getBrands,
  type BrandProps,
} from "../../store";

export default function CatalogFilter(): JSX.Element {
  const { t } = useTranslation();

  const dispatch = useAppDispatch();
  const brands = useAppSelector((state) => state.catalog.brands);

  const [searchParams, setSearchParams] = useSearchParams();
  const selectedBrands = searchParams.getAll("brandId");
  const selectedSeasons = searchParams.getAll("season");

  useEffect(() => {
    dispatch(getBrands());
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

  const seasons: Array<Season> = ["winter", "autumn-spring", "summer"];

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

  return (
    <div className="catalog-filter">
      <div>
        <h3>Brands</h3>
        <ul>{renderBrands(brands)}</ul>
      </div>
      <div>
        <h3>Season</h3>
        <ul>{renderSeasons(seasons)}</ul>
      </div>
    </div>
  );
}
