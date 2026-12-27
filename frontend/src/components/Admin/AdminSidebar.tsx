import { type JSX } from "react";
import { Link, NavLink } from "react-router";
import { useTranslation } from "react-i18next";
import { useAppDispatch, logout } from "../../store";
import Logo from "../Static/Logo";
import { ADMIN_LINKS } from "../../data/site";
import type { AdminLink } from "../../types";

export default function AdminSidebar(): JSX.Element {
  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch(logout());
  };

  const renderLinks = (links: Array<AdminLink>) => {
    return links.map((link) => {
      return (
        <NavLink key={link.label} to={link.href}>
          <i className={link.icon}></i>
          <span>{t(`admin.nav.${link.label}`)}</span>
        </NavLink>
      );
    });
  };

  return (
    <div className="admin-sidebar">
      <Logo className="logo-inverted" />
      <nav className="admin-sidebar-menu">{renderLinks(ADMIN_LINKS)}</nav>
      <nav className="admin-sidebar-submenu">
        <Link to="/">
          <i className="fa-solid fa-arrow-up-right-from-square"></i>
          <span>{t("admin.nav.visitWebsite")}</span>
        </Link>
        <button type="button" onClick={handleLogout}>
          <i className="fa-solid fa-arrow-right-from-bracket"></i>
          <span>{t("admin.nav.logout")}</span>
        </button>
      </nav>
    </div>
  );
}
