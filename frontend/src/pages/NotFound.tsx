import type { JSX } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import ortiM from "../assets/orti-m.png";

export default function NotFound(): JSX.Element {
  const { t } = useTranslation();

  return (
    <div className="container not-found-page">
      <img src={ortiM} alt="" />
      <div className="not-found-page-info">
        <h1>{t("notFound.title")}</h1>
        <p>{t("notFound.text")}</p>
        <div className="not-found-page-links">
          <Link to="/catalog" className="button button-primary">
            {t("notFound.catalog")}
          </Link>
          <Link to="/" className="button button-outline">
            {t("notFound.home")}
          </Link>
        </div>
        <span>{t("notFound.code")}</span>
      </div>
    </div>
  );
}
