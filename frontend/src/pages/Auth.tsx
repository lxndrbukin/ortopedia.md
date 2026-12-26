import { type JSX } from "react";
import { useTranslation } from "react-i18next";
import Logo from "../components/Static/Logo";
import AuthForm from "../components/Auth/AuthForm";
import ortiF from "../assets/orti-f.png";
import ortiM from "../assets/orti-m.png";

export default function Auth(): JSX.Element {
  const { t } = useTranslation();

  return (
    <div className="auth">
      <div className="auth-left">
        <Logo className="logo-inverted" />
        <div className="auth-info">
          <span>
            <img src={ortiF} alt="Orti" />
            <img src={ortiM} alt="Orti" />
          </span>
          <h1>{t("auth.panelTitle")}</h1>
          <p>{t("auth.panelText")}</p>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-form-wrapper">
          <h1>{t("auth.title")}</h1>
          <p>{t("auth.subtitle")}</p>
          <AuthForm />
        </div>
      </div>
    </div>
  );
}
