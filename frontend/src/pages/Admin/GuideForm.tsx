import { type JSX } from "react";
import MDEditor from "@uiw/react-md-editor";
import ImagePlaceholder from "../../components/Static/ImagePlaceholder";

export default function GuideForm(): JSX.Element {
  return (
    <div className="container admin-page">
      <header className="admin-page-header">
        <h1>New Guide</h1>
      </header>
      <form>
        <section className="product-form">
          <div className="product-form-main">
            <div className="admin-page-form">
              <h2>Romanian</h2>
              <div className="admin-page-form-inputs">
                <div className="admin-page-form-input">
                  <label>Title</label>
                  <input type="text" />
                </div>
                <div className="admin-page-form-input">
                  <label>Summary</label>
                  <input type="text" />
                </div>
                <div className="admin-page-form-input">
                  <label>Text</label>
                  <div className="admin-page-form-editor" data-color-mode="light">
                    <MDEditor height={360} />
                  </div>
                </div>
              </div>
            </div>
            <div className="admin-page-form">
              <h2>Russian</h2>
              <div className="admin-page-form-inputs">
                <div className="admin-page-form-input">
                  <label>Title</label>
                  <input type="text" />
                </div>
                <div className="admin-page-form-input">
                  <label>Summary</label>
                  <input type="text" />
                </div>
                <div className="admin-page-form-input">
                  <label>Text</label>
                  <div className="admin-page-form-editor" data-color-mode="light">
                    <MDEditor height={360} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <aside className="product-form-side">
            <div className="admin-page-form">
              <h2>Details</h2>
              <div className="admin-page-form-input">
                <label>Slug</label>
                <input type="text" placeholder="arch-support" />
              </div>
            </div>
            <div className="admin-page-form">
              <h2>Photos</h2>
              <div className="admin-page-form-photos">
                <label className="admin-page-form-image">
                  <ImagePlaceholder label="Photo" />
                  <input type="file" accept="image/jpeg,image/png,image/webp" />
                </label>
              </div>
            </div>
            <button type="submit">Save</button>
          </aside>
        </section>
      </form>
    </div>
  );
}
