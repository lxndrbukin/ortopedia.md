import { type JSX, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";
import {
  useAppDispatch,
  useAppSelector,
  getProducts,
  deleteProduct,
  type ProductProps,
} from "../../store";
import ImagePlaceholder from "../../components/Static/ImagePlaceholder";
import Alert from "../../components/UI/Alert";
import Pagination from "../../components/UI/Pagination";

export default function Products(): JSX.Element {
  const [error, setError] = useState<number | null>(null);
  const { t } = useTranslation();

  const dispatch = useAppDispatch();
  const lang = useAppSelector((state) => state.system.lang);
  const products = useAppSelector((state) => state.catalog.products);

  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const totalPages = Math.ceil(products.totalCount / products.pageSize);

  useEffect(() => {
    dispatch(getProducts({ lang, page }));
  }, [dispatch, lang, page]);

  const goToPage = (newPage: number) => {
    const next = new URLSearchParams(searchParams);
    next.set("page", String(newPage));
    setSearchParams(next);
  };

  const handleDelete = async (id: number, name: string) => {
    if (!window.confirm(t("admin.products.confirmDelete", { name }))) return;
    try {
      await dispatch(deleteProduct(id)).unwrap();
      setError(null);
    } catch (err) {
      setError(err as number);
    }
  };

  const renderItems = (items: Array<ProductProps>) => {
    return items.map((item) => {
      const maxPrice = Math.max(...item.sizes.map((s) => s.price));
      return (
        <tr key={item.id}>
          <td>{item.id}</td>
          <td>
            {item.images.length > 0 ? (
              <img className="thumb" src={item.images[0]} alt="" />
            ) : (
              <ImagePlaceholder
                label={t("admin.products.table.product")}
                className="thumb"
                iconSize={22}
              />
            )}
            <div className="item-info">
              <span>{item.title}</span>
              <span>{item.brandName}</span>
            </div>
          </td>
          <td>
            {item.sizes.map((s) => `${s.sizeFrom}-${s.sizeTo}`).join(", ")}
          </td>
          <td>
            {item.minPrice !== null && maxPrice > item.minPrice
              ? `${item.minPrice}-${maxPrice}`
              : item.minPrice}
          </td>
          <td>{item.categoryName}</td>
          <td className="actions">
            <Link to={`/admin/products/${item.id}`}>
              <i className="fa-solid fa-pen"></i>
            </Link>
            <button
              onClick={() => handleDelete(item.id, item.title)}
              type="button"
              className="danger"
            >
              <i className="fa-solid fa-trash"></i>
            </button>
          </td>
        </tr>
      );
    });
  };

  return (
    <div className="container admin-page">
      <header className="admin-page-header">
        <h1>{t("admin.products.title")}</h1>
        <Link to="/admin/products/new">
          <i className="fa-solid fa-plus"></i>
          <span>{t("admin.products.new")}</span>
        </Link>
      </header>
      {error && (
        <Alert
          className="error"
          icon="fa-regular fa-circle-xmark"
          message={
            error === 404
              ? t("admin.products.errors.notFound")
              : t("admin.errors.generic")
          }
        />
      )}
      <section className="products-table">
        <table>
          <thead>
            <tr>
              <th>{t("admin.table.id")}</th>
              <th>{t("admin.products.table.product")}</th>
              <th>{t("admin.products.table.sizes")}</th>
              <th>{t("admin.products.table.price")}</th>
              <th>{t("admin.products.table.category")}</th>
              <th>{t("admin.table.actions")}</th>
            </tr>
          </thead>
          <tbody>{renderItems(products.items)}</tbody>
        </table>
        <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
      </section>
    </div>
  );
}
