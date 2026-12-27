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
  uploadCategoryImage,
} from "../../store";
import axios from "axios";
import ImagePlaceholder from "../../components/Static/ImagePlaceholder";
import { type CategoryEditProps } from "../../store";
import { API_URL } from "../../api";

export default function CategoryForm({
  id,
  setError,
}: {
  id: number | null;
  setError: Dispatch<SetStateAction<number | null>>;
}): JSX.Element {
  const [form, setForm] = useState({ nameRO: "", nameRU: "", slug: "" });
  const [images, setImages] = useState<Array<{ id: number; imageUrl: string }>>(
    [],
  );
  const [file, setFile] = useState<File | null>(null);

  const dispatch = useAppDispatch();
  const lang = useAppSelector((state) => state.system.lang);

  const previewUrl = file ? URL.createObjectURL(file) : images[0]?.imageUrl;

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = {
      slug: form.slug,
      translations: [
        { language: "ro", name: form.nameRO },
        { language: "ru", name: form.nameRU },
      ],
    };
    try {
      const created = await dispatch(
        createCategory({ data: body, lang }),
      ).unwrap();
      if (file) {
        await dispatch(uploadCategoryImage({ id: created.id, file })).unwrap();
      }
      setError(null);
      setForm({ nameRO: "", nameRU: "", slug: "" });
      setFile(null);
    } catch (err) {
      setError(err as number);
    }
  };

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

  return (
    <div className="admin-page-form">
      {id ? <h2>Edit category</h2> : <h2>New Category</h2>}
      <form onSubmit={handleSubmit}>
        <div className="admin-page-form-inputs">
          <div className="admin-page-form-input">
            <label htmlFor="nameRO">Name in Romanian</label>
            <input
              onChange={(e) => setForm({ ...form, nameRO: e.target.value })}
              value={form.nameRO}
              id="nameRO"
              name="nameRO"
              type="text"
            />
          </div>
          <div className="admin-page-form-input">
            <label htmlFor="nameRU">Name in Russian</label>
            <input
              onChange={(e) => setForm({ ...form, nameRU: e.target.value })}
              value={form.nameRU}
              id="nameRU"
              name="nameRU"
              type="text"
            />
          </div>
          <div className="admin-page-form-input">
            <label htmlFor="slug">Slug</label>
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
            <ImagePlaceholder label="photo" />
          )}
          <input
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            type="file"
            accept="image/jpeg,image/png,image/webp"
          />
        </label>
        <button type="submit">Submit</button>
        <button type="button">Delete</button>
      </form>
    </div>
  );
}
