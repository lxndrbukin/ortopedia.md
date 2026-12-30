import {
  type JSX,
  type Dispatch,
  type SetStateAction,
  type SubmitEvent,
  useEffect,
  useState,
} from "react";
import {
  useAppDispatch,
  useAppSelector,
  createCategory,
  updateCategory,
  deleteCategory,
  uploadCategoryImage,
  deleteCategoryImage,
  type CategoryBodyProps,
} from "../../store";
import axios from "axios";
import ImagePlaceholder from "../../components/Static/ImagePlaceholder";
import { type CategoryEditProps } from "../../store";
import { API_URL } from "../../api";
import { useTranslation } from "react-i18next";

export default function CategoryForm({
  id,
  setError,
  setEditingId,
}: {
  id: number | null;
  setError: Dispatch<SetStateAction<number | null>>;
  setEditingId: Dispatch<SetStateAction<number | null>>;
}): JSX.Element {
  const { t } = useTranslation();
  const [form, setForm] = useState({ nameRO: "", nameRU: "", slug: "" });
  const [images, setImages] = useState<Array<{ id: number; imageUrl: string }>>(
    [],
  );
  const [file, setFile] = useState<File | null>(null);

  const dispatch = useAppDispatch();
  const lang = useAppSelector((state) => state.system.lang);

  const previewUrl = file ? URL.createObjectURL(file) : images[0]?.imageUrl;

  useEffect(() => {
    if (id) {
      const fetchData = async (id: number) => {
        try {
          const res = await axios.get<CategoryEditProps>(
            `${API_URL}/api/categories/${id}/edit`,
          );
          const ro = res.data.translations.find((t) => t.language === "ro");
          const ru = res.data.translations.find((t) => t.language === "ru");
          setForm({
            nameRO: ro?.name ?? "",
            nameRU: ru?.name ?? "",
            slug: res.data.slug,
          });
          setImages(res.data.images);
          setError(null);
        } catch (err) {
          if (axios.isAxiosError(err) && err.response) {
            setError(err.response.status);
          } else {
            setError(500);
          }
        }
      };
      fetchData(id);
    }
  }, [id, setError]);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body: CategoryBodyProps = {
      slug: form.slug,
      translations: [
        { language: "ro", name: form.nameRO },
        { language: "ru", name: form.nameRU },
      ],
    };
    try {
      let categoryId: number;
      if (id) {
        await dispatch(updateCategory({ id, data: body, lang })).unwrap();
        categoryId = id;
      } else {
        const created = await dispatch(
          createCategory({ data: body, lang }),
        ).unwrap();
        categoryId = created.id;
      }
      if (file) {
        const uploaded = await dispatch(
          uploadCategoryImage({ id: categoryId, file }),
        ).unwrap();
        if (images[0]) {
          await dispatch(
            deleteCategoryImage({ id: categoryId, imageId: images[0].id }),
          ).unwrap();
        }
        setImages([uploaded]);
      }
      setError(null);
      if (!id) {
        setForm({ nameRO: "", nameRU: "", slug: "" });
        setImages([]);
      }
      setFile(null);
    } catch (err) {
      setError(err as number);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!window.confirm(t("admin.categories.confirmDelete", { name }))) return;
    try {
      await dispatch(deleteCategory(id)).unwrap();
      setEditingId(null);
      setError(null);
    } catch (err) {
      setError(err === 409 ? 4091 : (err as number));
    }
  };

  return (
    <div className="admin-page-form">
      <h2>
        {id ? t("admin.categories.editTitle") : t("admin.categories.new")}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="admin-page-form-inputs">
          <div className="admin-page-form-input">
            <label htmlFor="nameRO">{t("admin.categories.nameRo")}</label>
            <input
              onChange={(e) => setForm({ ...form, nameRO: e.target.value })}
              value={form.nameRO}
              id="nameRO"
              name="nameRO"
              type="text"
            />
          </div>
          <div className="admin-page-form-input">
            <label htmlFor="nameRU">{t("admin.categories.nameRu")}</label>
            <input
              onChange={(e) => setForm({ ...form, nameRU: e.target.value })}
              value={form.nameRU}
              id="nameRU"
              name="nameRU"
              type="text"
            />
          </div>
          <div className="admin-page-form-input">
            <label htmlFor="slug">{t("admin.categories.slug")}</label>
            <input
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              value={form.slug}
              id="slug"
              name="slug"
              type="text"
            />
          </div>
        </div>
        <label className="admin-page-form-image">
          {previewUrl ? (
            <img src={previewUrl} alt="image" />
          ) : (
            <ImagePlaceholder label={t("admin.categories.photo")} />
          )}
          <input
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            type="file"
            accept="image/jpeg,image/png,image/webp"
          />
        </label>
        <div className="admin-page-form-actions">
          <button type="submit">{t("admin.categories.submit")}</button>
          {id && (
            <button
              type="button"
              className="danger"
              onClick={() =>
                handleDelete(id, form[lang === "ro" ? "nameRO" : "nameRU"])
              }
            >
              {t("admin.categories.delete")}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
