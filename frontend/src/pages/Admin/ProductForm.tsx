import { type JSX, useState, useEffect, type ChangeEvent } from "react";
import { useAppDispatch, useAppSelector } from "../../store";
import { getBrands, getCategories } from "../../store";
import ImagePlaceholder from "../../components/Static/ImagePlaceholder";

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

  const dispatch = useAppDispatch();
  const lang = useAppSelector((state) => state.system.lang);
  const brands = useAppSelector((state) => state.catalog.brands);
  const categories = useAppSelector((state) => state.catalog.categories);

  useEffect(() => {
    dispatch(getBrands());
    dispatch(getCategories(lang));
  }, [dispatch, lang]);

  const renderFiles = (files: Array<File>) => {
    if (files.length === 0) return;
    return files.map((file, i) => {
      const url = URL.createObjectURL(file);

      return <img key={i} src={url} />;
    });
  };

  const renderOptions = (options: Array<{ id?: number; name?: string }>) => {
    return options.map((option) => {
      return <option key={option.id}>{option.name}</option>;
    });
  };

  const setRow = (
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

  const handleSizeChange = (i: number, e: ChangeEvent<HTMLInputElement>) => {
    setSizeRows(
      setRow(sizeRows, i, e.target.name as keyof SizeRow, e.target.value),
    );
  };

  const renderSizeInputRows = (sizeRows: Array<SizeRow>) => {
    return sizeRows.map((sizeRow, i) => {
      return (
        <div key={i} className="admin-page-form-input admin-page-form-size">
          <input
            name="sizeFrom"
            onChange={(e) => handleSizeChange(i, e)}
            value={sizeRow.sizeFrom}
            placeholder="Size From"
            type="text"
          />
          <input
            name="sizeTo"
            onChange={(e) => handleSizeChange(i, e)}
            value={sizeRow.sizeTo}
            placeholder="Size To"
            type="text"
          />
          <input
            name="price"
            onChange={(e) => handleSizeChange(i, e)}
            value={sizeRow.price}
            placeholder="Price"
            type="text"
          />
        </div>
      );
    });
  };

  return (
    <div className="container admin-page">
      <header className="admin-page-header">
        <h1>New Product</h1>
      </header>
      <section className="product-form">
        <div className="product-form-main">
          <div className="admin-page-form">
            <h2>Details</h2>
            <div className="admin-page-form-section">
              <div className="admin-page-form-inputs">
                <div className="admin-page-form-input">
                  <label>Name Romanian</label>
                  <input type="text" />
                </div>
                <div className="admin-page-form-input">
                  <label>Description Romanian</label>
                  <textarea />
                </div>
              </div>
              <div className="admin-page-form-inputs">
                <div className="admin-page-form-input">
                  <label>Name Russian</label>
                  <input type="text" />
                </div>
                <div className="admin-page-form-input">
                  <label>Description Russian</label>
                  <textarea />
                </div>
              </div>
            </div>
            <div className="admin-page-form-section">
              <div className="admin-page-form-input">
                <label>Brand</label>
                <select>{renderOptions(brands)}</select>
              </div>
              <div className="admin-page-form-input">
                <label>Category</label>
                <select>{renderOptions(categories)}</select>
              </div>
              <div className="admin-page-form-input">
                <label>Season</label>
                <select>
                  <option>Winter</option>
                  <option>Autumn-Spring</option>
                  <option>Summer</option>
                </select>
              </div>
              <div className="admin-page-form-input">
                <label>For who</label>
                <select>
                  <option value="">-</option>
                  <option value="M">Boys</option>
                  <option value="F">Girls</option>
                </select>
              </div>
            </div>
          </div>
          <div className="admin-page-form">
            <div>
              <h2>Sizes and prices</h2>
              <button
                onClick={() =>
                  setSizeRows([
                    ...sizeRows,
                    { sizeFrom: "", sizeTo: "", price: "" },
                  ])
                }
              >
                +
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
        </aside>
      </section>
    </div>
  );
}
