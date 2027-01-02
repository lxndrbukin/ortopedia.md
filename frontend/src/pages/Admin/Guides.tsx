import { type JSX } from "react";
import { Link } from "react-router";

export default function Guides(): JSX.Element {
  return (
    <div className="container admin-page">
      <header className="admin-page-header">
        <h1>Guides</h1>
        <Link to="/admin/guides/new">+ New Guide</Link>
      </header>
      <section>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Guide</th>
              <th>Languages</th>
              <th>On site</th>
              <th>Actions</th>
            </tr>
          </thead>
        </table>
      </section>
    </div>
  );
}
