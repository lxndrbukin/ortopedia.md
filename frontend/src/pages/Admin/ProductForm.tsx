import {
  type JSX,
  useState,
  useEffect,
  type ChangeEvent,
  type SubmitEvent,
} from "react";
import axios from "axios";
import { API_URL } from "../../api";
import { useParams, useNavigate } from "react-router";
import {
  useAppDispatch,
  useAppSelector,
  type Gender,
  type Season,
  type ProductBodyProps,
  type ProductEditProps,
  createProduct,
  updateProduct,
  uploadProductImage,
  deleteProductImage,
} from "../../store";
import { getBrands, getCategories } from "../../store";
import ImagePlaceholder from "../../components/Static/ImagePlaceholder";
import Alert from "../../components/UI/Alert";

type SizeRow = {
  sizeFrom: string;
  sizeTo: string;
  price: string;
};

export default function ProductForm(): JSX.Element {
  const [files, setFiles] = useState<Array<File>>([]);
  const [sizeRows, setSizeRows] = useState<Array<SizeRow>>([
    { sizeFrom: "", sizeTo: "", price: "" },
  ]);
  const [images, setImages] = useState<Array<{ id: number; imageUrl: string }>>(
    [],
  );
  const [form, setForm] = useState({
    titleRO: "",
    titleRU: "",
    descRO: "",
    descRU: "",
    brandId: "",
    categoryId: "",
    gender: "",
    season: "",
  });
  const [error, setError] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const navigate = useNavigate();
  const params = useParams();
  const id = params.id ? Number(params.id) : null;

  const dispatch = useAppDispatch();
  const lang = useAppSelector((state) => state.system.lang);
  const brands = useAppSelector((state) => state.catalog.brands);
  const categories = useAppSelector((state) => state.catalog.categories);

  useEffect(() => {
    dispatch(getBrands());
    dispatch(getCategories(lang));
  }, [dispatch, lang]);

  useEffect(() => {
    if (id) {
      const fetchData = async (id: number) => {
        try {
          const res = await axios.get<ProductEditProps>(
            `${API_URL}/api/products/${id}/edit`,
          );
          const ro = res.data.translations.find((t) => t.language === "ro");
          const ru = res.data.translations.find((t) => t.language === "ru");
          setForm({
            titleRO: ro?.title ?? "",
            titleRU: ru?.title ?? "",
            descRO: ro?.description ?? "",
            descRU: ru?.description ?? "",
            brandId: res.data.brandId ? String(res.data.brandId) : "",
            categoryId: String(res.data.categoryId),
            season: res.data.season ?? "",
            gender: res.data.gender ?? "",
          });
          setSizeRows(
            res.data.sizes.map((row) => ({
              sizeFrom: String(row.sizeFrom),
              sizeTo: String(row.sizeTo),
              price: String(row.price),
            })),
          );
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

  const setSizeRow = (
    sizeRows: Array<SizeRow>,
    rowIndex: number,
    label: keyof SizeRow,
    value: string,
  ) => {
    return sizeRows.map((row, i) => {
      if (i === rowIndex) {
        return { ...row, [label]: value };
      }
      return row;
    });
  };

  const removeSizeRow = (i: number) => {
    setSizeRows(sizeRows.filter((_, index) => index !== i));
  };

  const removeFile = (i: number) => {
    setFiles(files.filter((_, index) => index !== i));
  };

  const handleDeleteImage = async (imageId: number) => {
    if (!id) return;
    if (!window.confirm("Do you want to delete the image?")) return;
    try {
      await dispatch(deleteProductImage({ id, imageId })).unwrap();
      setImages(images.filter((image) => image.id !== imageId));
    } catch (err) {
      setError(err as number);
    }
  };

  const handleSizeChange = (i: number, e: ChangeEvent<HTMLInputElement>) => {
    setSizeRows(
      setSizeRow(sizeRows, i, e.target.name as keyof SizeRow, e.target.value),
    );
  };

  const handleFormChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body: ProductBodyProps = {
      categoryId: Number(form.categoryId),
      season: (form.season as Season) || null,
      gender: (form.gender as Gender) || null,
      brandId: form.brandId ? Number(form.brandId) : null,
      translations: [
        { language: "ro", title: form.titleRO, description: form.descRO },
        { language: "ru", title: form.titleRU, description: form.descRU },
      ],
      sizes: sizeRows.map((row) => ({
        sizeFrom: Number(row.sizeFrom),
        sizeTo: Number(row.sizeTo),
        price: Number(row.price),
      })),
    };

    try {
      setIsSaving(true);
      let productId: number;
      if (id) {
        await dispatch(updateProduct({ id, data: body })).unwrap();
        productId = id;
      } else {
        const created = await dispatch(createProduct(body)).unwrap();
        productId = created.id;
      }
      for (const file of files) {
        await dispatch(uploadProductImage({ id: productId, file })).unwrap();
      }
      setError(null);
      navigate("/admin/products");
    } catch (err) {
      setError(err as number);
    } finally {
      setIsSaving(false);
    }
  };

  const renderFiles = (files: Array<File>) => {
    if (files.length === 0) return;
    return files.map((file, i) => {
      const url = URL.createObjectURL(file);

      return (
        <div key={i} className="admin-page-form-photo">
          <img src={url} />
          <button type="button" onClick={() => removeFile(i)}>
            <i className="fa-solid fa-trash"></i>
          </button>
        </div>
      );
    });
  };

  const renderImages = (images: Array<{ id: number; imageUrl: string }>) => {
    if (images.length === 0) return;
    return images.map((image) => {
      return (
        <div key={image.id} className="admin-page-form-photo">
          <img src={image.imageUrl} />
          <button type="button" onClick={() => handleDeleteImage(image.id)}>
            <i className="fa-solid fa-trash"></i>
          </button>
        </div>
      );
    });
  };

  const renderOptions = (options: Array<{ id?: number; name?: string }>) => {
    return options.map((option) => {
      return (
        <option key={option.id} value={option.id}>
          {option.name}
        </option>
      );
    });
  };

  const renderSizeInputRows = (sizeRows: Array<SizeRow>) => {
    return sizeRows.map((sizeRow, i) => {
      return (
        <div key={i} className="admin-page-form-input admin-page-form-size">
          <input
            min="18"
            required
            name="sizeFrom"
            onChange={(e) => handleSizeChange(i, e)}
            value={sizeRow.sizeFrom}
            placeholder="Size From"
            type="number"
          />
          <input
            min={sizeRow.sizeFrom || 18}
            required
            name="sizeTo"
            onChange={(e) => handleSizeChange(i, e)}
            value={sizeRow.sizeTo}
            placeholder="Size To"
            type="number"
          />
          <input
            required
            min="1"
            name="price"
            onChange={(e) => handleSizeChange(i, e)}
            value={sizeRow.price}
            placeholder="Price"
            type="number"
          />
          <button
            disabled={sizeRows.length < 2}
            type="button"
            onClick={() => removeSizeRow(i)}
          >
            <i className="fa-solid fa-trash"></i>
          </button>
        </div>
      );
    });
  };

  return (
    <div className="container admin-page">
      <header className="admin-page-header">
        <h1>{id ? "Edit Product" : "New Product"}</h1>
      </header>
      {error && <Alert icon={""} className="error" message="Error" />}
      <form onSubmit={handleSubmit}>
        <section className="product-form">
          <div className="product-form-main">
            <div className="admin-page-form">
              <h2>Details</h2>
              <div className="admin-page-form-section">
                <div className="admin-page-form-inputs">
                  <div className="admin-page-form-input">
                    <label>Name Romanian</label>
                    <input
                      required
                      value={form.titleRO}
                      onChange={handleFormChange}
                      name="titleRO"
                      type="text"
                    />
                  </div>
                  <div className="admin-page-form-input">
                    <label>Description Romanian</label>
                    <textarea
                      value={form.descRO}
                      onChange={handleFormChange}
                      name="descRO"
                    />
                  </div>
                </div>
                <div className="admin-page-form-inputs">
                  <div className="admin-page-form-input">
                    <label>Name Russian</label>
                    <input
                      required
                      value={form.titleRU}
                      onChange={handleFormChange}
                      name="titleRU"
                      type="text"
                    />
                  </div>
                  <div className="admin-page-form-input">
                    <label>Description Russian</label>
                    <textarea
                      value={form.descRU}
                      onChange={handleFormChange}
                      name="descRU"
                    />
                  </div>
                </div>
              </div>
              <div className="admin-page-form-section">
                <div className="admin-page-form-input">
                  <label>Category</label>
                  <select
                    required
                    value={form.categoryId}
                    name="categoryId"
                    onChange={handleFormChange}
                  >
                    <option value="">Choose a category</option>
                    {renderOptions(categories)}
                  </select>
                </div>
                <div className="admin-page-form-input">
                  <label>Brand</label>
                  <select
                    value={form.brandId}
                    name="brandId"
                    onChange={handleFormChange}
                  >
                    <option value="">—</option>
                    {renderOptions(brands)}
                  </select>
                </div>
                <div className="admin-page-form-input">
                  <label>Season</label>
                  <select
                    value={form.season}
                    name="season"
                    onChange={handleFormChange}
                  >
                    <option value="">—</option>
                    <option value="winter">Winter</option>
                    <option value="autumn-spring">Autumn-Spring</option>
                    <option value="summer">Summer</option>
                  </select>
                </div>
                <div className="admin-page-form-input">
                  <label>For who</label>
                  <select
                    value={form.gender}
                    name="gender"
                    onChange={handleFormChange}
                  >
                    <option value="">—</option>
                    <option value="M">Boys</option>
                    <option value="F">Girls</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="admin-page-form">
              <div className="admin-page-form-head">
                <h2>Sizes and prices</h2>
                <button
                  type="button"
                  className="admin-page-form-add"
                  onClick={() =>
                    setSizeRows([
                      ...sizeRows,
                      { sizeFrom: "", sizeTo: "", price: "" },
                    ])
                  }
                >
                  <i className="fa-solid fa-plus"></i>
                  <span>Add size</span>
                </button>
              </div>
              <div className="admin-page-form-sizes">
                <div className="admin-page-form-sizes-head">
                  <span>Size from</span>
                  <span>Size to</span>
                  <span>Price</span>
                </div>
                {renderSizeInputRows(sizeRows)}
              </div>
            </div>
          </div>
          <aside className="product-form-side">
            <div className="admin-page-form">
              <h2>Photos</h2>
              <div className="admin-page-form-photos">
                {renderImages(images)}
                {renderFiles(files)}
                <label className="admin-page-form-image">
                  <ImagePlaceholder label={"Photo"} />
                  <input
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) setFiles([...files, file]);
                    }}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                  />
                </label>
              </div>
            </div>
            <button disabled={isSaving} type="submit">
              Save
            </button>
          </aside>
        </section>
      </form>
    </div>
  );
}
