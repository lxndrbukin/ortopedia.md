import { type JSX, type SubmitEvent } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector, login } from "../../store";
import Alert from "../UI/Alert";

export default function AuthForm(): JSX.Element {
  const dispatch = useAppDispatch();
  const error = useAppSelector((state) => state.auth.error);

  const { t } = useTranslation();

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    dispatch(login({ email, password }));
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="form-input">
          <label htmlFor="auth-email">{t("auth.email")}</label>
          <input
            id="auth-email"
            name="email"
            type="email"
            placeholder={t("auth.email")}
            required
          />
        </div>
        <div className="form-input">
          <label htmlFor="auth-password">{t("auth.password")}</label>
          <input
            id="auth-password"
            name="password"
            type="password"
            placeholder="********"
            required
          />
        </div>
        <button type="submit">{t("auth.submit")}</button>
      </form>
      {error && (
        <Alert
          className="error"
          icon="fa-regular fa-circle-xmark"
          message={
            error === 401
              ? t("auth.errors.invalidCredentials")
              : t("auth.errors.generic")
          }
        />
      )}
    </>
  );
}
