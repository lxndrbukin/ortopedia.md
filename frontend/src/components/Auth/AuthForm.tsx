import { type JSX, type SubmitEvent } from "react";
import { useNavigate, Navigate } from "react-router";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector, login } from "../../store";
import Alert from "../UI/Alert";

export default function AuthForm(): JSX.Element {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);
  const error = useAppSelector((state) => state.auth.error);
  const status = useAppSelector((state) => state.auth.status.auth);

  const { t } = useTranslation();

  const navigate = useNavigate();

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      await dispatch(login({ email, password })).unwrap();
      navigate("/");
    } catch {
      // error is stored in the auth slice and shown by the <Alert />
    }
  };

  if (token) return <Navigate to="/" replace />;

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
        <button disabled={status === "loading"} type="submit">
          {status === "loading" ? t("auth.submitting") : t("auth.submit")}
        </button>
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
