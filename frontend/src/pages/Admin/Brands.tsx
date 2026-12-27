import { type JSX, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  useAppDispatch,
  useAppSelector,
  getBrands,
  createBrand,
  deleteBrand,
  updateBrand,
  type BrandProps,
} from "../../store";
import Alert from "../../components/UI/Alert";

export default function Brands(): JSX.Element {
  const { t } = useTranslation();

  const [error, setError] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draftName, setDraftName] = useState<string>("");
  const [isAdding, setIsAdding] = useState<boolean>(false);

  const dispatch = useAppDispatch();
  const brands = useAppSelector((state) => state.catalog.brands);

  useEffect(() => {
    dispatch(getBrands());
  }, [dispatch]);

  const handleDelete = async (brand: BrandProps) => {
    if (
      !window.confirm(t("admin.brands.confirmDelete", { name: brand.name }))
    ) {
      return;
    }
    try {
      await dispatch(deleteBrand(brand.id)).unwrap();
      setError(null);
    } catch (err) {
      setError(err as number);
    }
  };

  const handleSave = async (brand: BrandProps) => {
    if (brand.name === draftName) {
      setEditingId(null);
      return;
    }
    if (draftName.trim().length === 0) return;
    if (
      !window.confirm(
        t("admin.brands.confirmUpdate", {
          name: brand.name,
          newName: draftName.trim(),
        }),
      )
    ) {
      return;
    }
    try {
      await dispatch(
        updateBrand({ id: brand.id, name: draftName.trim() }),
      ).unwrap();
      setDraftName("");
      setEditingId(null);
      setError(null);
    } catch (err) {
      setError(err as number);
    }
  };

  const handleCreate = async (brandName: string) => {
    if (brandName.trim().length === 0) {
      setIsAdding(false);
      return;
    }
    if (
      !window.confirm(
        t("admin.brands.confirmCreate", { name: brandName.trim() }),
      )
    ) {
      return;
    }
    try {
      await dispatch(createBrand(brandName.trim())).unwrap();
      setDraftName("");
      setIsAdding(false);
      setError(null);
    } catch (err) {
      setError(err as number);
    }
  };

  const renderBrands = (brands: Array<BrandProps>) => {
    return brands.map((brand) => {
      return (
        <tr key={brand.id}>
          <td>{brand.id}</td>
          <td>
            {brand.id === editingId ? (
              <input
                autoFocus
                onChange={(e) => setDraftName(e.target.value)}
                value={draftName}
              />
            ) : (
              brand.name
            )}
          </td>
          <td className="actions">
            {brand.id === editingId ? (
              <button
                type="button"
                className="danger"
                onClick={() => setEditingId(null)}
              >
                <i className="fa-solid fa-ban"></i>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setDraftName(brand.name);
                  setEditingId(brand.id);
                  setIsAdding(false);
                }}
              >
                <i className="fa-solid fa-pen"></i>
              </button>
            )}
            {brand.id === editingId ? (
              <button type="button" onClick={() => handleSave(brand)}>
                <i className="fa-solid fa-floppy-disk"></i>
              </button>
            ) : (
              <button
                onClick={() => handleDelete(brand)}
                type="button"
                className="danger"
              >
                <i className="fa-solid fa-trash"></i>
              </button>
            )}
          </td>
        </tr>
      );
    });
  };

  return (
    <div className="container admin-page">
      <header className="admin-page-header">
        <h1>{t("admin.brands.title")}</h1>
        <button
          disabled={isAdding}
          onClick={() => {
            setIsAdding(true);
            setDraftName("");
            setEditingId(null);
          }}
          type="button"
        >
          <i className="fa-solid fa-plus"></i>
          <span>{t("admin.brands.new")}</span>
        </button>
      </header>
      {error && (
        <Alert
          className="error"
          icon="fa-regular fa-circle-xmark"
          message={
            error === 409
              ? t("admin.brands.errors.hasProducts")
              : t("admin.errors.generic")
          }
        />
      )}
      <table>
        <thead>
          <tr>
            <th>{t("admin.table.id")}</th>
            <th>{t("admin.table.name")}</th>
            <th>{t("admin.table.actions")}</th>
          </tr>
        </thead>
        <tbody>
          {renderBrands(brands)}
          {isAdding && (
            <tr>
              <td></td>
              <td>
                <input
                  value={draftName}
                  autoFocus
                  onChange={(e) => setDraftName(e.target.value)}
                />
              </td>
              <td>
                <button
                  type="button"
                  className="danger"
                  onClick={() => {
                    setIsAdding(false);
                    setDraftName("");
                  }}
                >
                  <i className="fa-solid fa-ban"></i>
                </button>
                <button type="button" onClick={() => handleCreate(draftName)}>
                  <i className="fa-solid fa-floppy-disk"></i>
                </button>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
