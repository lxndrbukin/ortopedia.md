import { type JSX, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { getCategories } from "./store";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";

export default function App(): JSX.Element {
  const dispatch = useAppDispatch();
  const lang = useAppSelector((state) => state.system.lang);
  const { categories } = useAppSelector((state) => state.catalog);

  useEffect(() => {
    dispatch(getCategories(lang));
  }, [dispatch, lang])

  return (
    <div className="app">
      <Header categories={categories} />
      <main>
        <Home categories={categories} />
      </main>
      <Footer categories={categories} />
    </div>
  );
}
