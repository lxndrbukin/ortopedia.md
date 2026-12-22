import { type JSX, useEffect } from "react";
import { useSearchParams } from "react-router";
import {
  useAppDispatch,
  useAppSelector,
  getBrands,
  type BrandProps,
} from "../../store";

export default function CatalogFilter(): JSX.Element {
  const dispatch = useAppDispatch();
  const brands = useAppSelector((state) => state.catalog.brands);

  const [searchParams, setSearchParams] = useSearchParams();
  const selectedBrands = searchParams.getAll("brandId");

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

  return (
    <div className="catalog-filter">
      <div>
        <h3>Brands</h3>
        <ul>{renderBrands(brands)}</ul>
      </div>
    </div>
  );
}
