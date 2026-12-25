import { type JSX } from "react";
import { useTranslation } from "react-i18next";

export default function AuthForm(): JSX.Element {
  const { t } = useTranslation();

  return (
    <form>
      <div className="form-input">
        <label htmlFor="auth-email">{t("auth.email")}</label>
        <input id="auth-email" type="email" placeholder={t("auth.email")} />
      </div>
      <div className="form-input">
        <label htmlFor="auth-password">{t("auth.password")}</label>
        <input id="auth-password" type="password" placeholder="********" />
      </div>
      <button type="submit">{t("auth.submit")}</button>
    </form>
  );
}
