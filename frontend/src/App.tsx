import { type JSX, useEffect } from "react";
import { Outlet } from "react-router";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { getCategories } from "./store";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

export default function App(): JSX.Element {
  const dispatch = useAppDispatch();
  const lang = useAppSelector((state) => state.system.lang);
  const { categories } = useAppSelector((state) => state.catalog);

  useEffect(() => {
    dispatch(getCategories(lang));
  }, [dispatch, lang]);

  return (
    <div className="app">
      <Header categories={categories} />
      <main>
        <Outlet />
      </main>
      <Footer categories={categories} />
    </div>
  );
}
