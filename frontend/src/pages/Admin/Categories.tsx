import { type JSX, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  useAppDispatch,
  useAppSelector,
  getCategories,
  type CategoryProps,
} from "../../store";
import CategoryForm from "./CategoryForm";
import Alert from "../../components/UI/Alert";

export default function Categories(): JSX.Element {
  const { t } = useTranslation();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState<number | null>(null);

  const dispatch = useAppDispatch();
  const lang = useAppSelector((state) => state.system.lang);
  const categories = useAppSelector((state) => state.catalog.categories);

  useEffect(() => {
    dispatch(getCategories(lang));
  }, [dispatch, lang]);

  const renderCategories = (categories: Array<CategoryProps>) => {
    return categories.map((cat) => {
      return (
        <li onClick={() => setEditingId(cat.id)} key={cat.id}>
          <img src={cat.images[0]} alt={cat.name} />
          <span>{cat.name}</span>
          <div className="order-actions">
            <button type="button">
              <i className="fa-solid fa-arrow-up"></i>
            </button>
            <button type="button">
              <i className="fa-solid fa-arrow-down"></i>
            </button>
          </div>
        </li>
      );
    });
  };

  return (
    <div className="container admin-page">
      <header className="admin-page-header">
        <h1>{t("admin.categories.title")}</h1>
        <button type="button" onClick={() => setEditingId(null)}>
          <i className="fa-solid fa-plus"></i>
          <span>{t("admin.categories.new")}</span>
        </button>
      </header>
      {error && (
        <Alert
          className="error"
          icon="fa-regular fa-circle-xmark"
          message={
            error === 409
              ? t("admin.categories.errors.slugTaken")
              : error === 4091
                ? t("admin.categories.errors.hasProducts")
                : t("admin.errors.generic")
          }
        />
      )}
      <section>
        <div className="admin-page-categories">
          <h2>{t("admin.categories.orderTitle")}</h2>
          <p>{t("admin.categories.orderText")}</p>
          <ul>{renderCategories(categories)}</ul>
        </div>
        <CategoryForm
          key={editingId}
          id={editingId}
          setEditingId={setEditingId}
          setError={setError}
        />
      </section>
    </div>
  );
}
