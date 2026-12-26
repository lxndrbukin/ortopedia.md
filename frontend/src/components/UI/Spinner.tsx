import type { JSX } from "react";
import { useTranslation } from "react-i18next";

export default function Spinner(): JSX.Element {
  const { t } = useTranslation();

  return (
    <div role="status" className="spinner-page">
      <div className="spinner" />
      <span className="sr-only">{t("common.loading")}</span>
    </div>
  );
}
