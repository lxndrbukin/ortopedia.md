import { type JSX, useEffect } from "react";
import { useAppSelector, useAppDispatch, getProducts } from "../store";
import { PLACEHOLDER_GUIDES } from "../data/placeholder";
import type { CategoryProps } from "../store";
import Hero from "../components/Static/Hero";
import SizeShop from "../components/Static/SizeShop";
import WhyOrtopedia from "../components/Static/WhyOrtopedia";
import Brands from "../components/Static/Brands";
import Stores from "../components/Static/Stores";
import Categories from "../components/Categories/Categories";
import NewArrivals from "../components/Products/NewArrivals";
import Guides from "../components/Guides/Guides";

interface HomeProps {
  categories: Array<CategoryProps>;
}

export default function Home({ categories }: HomeProps): JSX.Element {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.catalog.products);
  const lang = useAppSelector((state) => state.system.lang);

  useEffect(() => {
    dispatch(getProducts(lang));
  }, [dispatch, lang]);

  return (
    <>
      <Hero />
      <SizeShop />
      <Categories categories={categories} />
      <WhyOrtopedia />
      <NewArrivals products={products} />
      <Brands />
      <Guides guides={PLACEHOLDER_GUIDES} />
      <Stores />
    </>
  );
}
