import { type JSX, useEffect } from "react";
import { Outlet } from "react-router";
import { useAppSelector, useAppDispatch, getMe } from "../store";
import AdminSidebar from "../components/Admin/AdminSidebar";
import Auth from "./Auth";
import Spinner from "../components/UI/Spinner";

export default function Admin(): JSX.Element {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);
  const userStatus = useAppSelector((state) => state.auth.status.user);
  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    if (token) {
      dispatch(getMe());
    }
  }, [dispatch, token]);

  if (token && !user && userStatus !== "failed") return <Spinner />;
  if (user?.role === "admin")
    return (
      <div className="admin">
        <AdminSidebar />
        <Outlet />
      </div>
    );
  return <Auth />;
}
