import { createBrowserRouter, Navigate } from "react-router";
import App from "../App";
import Home from "../pages/Home";
import Catalog from "../pages/Catalog";
import Product from "../pages/Product";
import Admin from "../pages/Admin";
import Brands from "../pages/Admin/Brands";
import Categories from "../pages/Admin/Categories";
import Products from "../pages/Admin/Products";
import ProductForm from "../pages/Admin/ProductForm";
import Guides from "../pages/Admin/Guides";
import NotFound from "../pages/NotFound";
import GuideForm from "../pages/Admin/GuideForm";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/catalog",
        element: <Catalog />,
      },
      {
        path: "/products/:id",
        element: <Product />,
      },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "/admin",
    element: <Admin />,
    children: [
      {
        index: true,
        element: <Navigate to="/admin/products" replace />,
      },
      {
        path: "brands",
        element: <Brands />,
      },
      {
        path: "categories",
        element: <Categories />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "products/new",
        element: <ProductForm />,
      },
      {
        path: "products/:id",
        element: <ProductForm />,
      },
      {
        path: "guides",
        element: <Guides />,
      },
      {
        path: "guides/new",
        element: <GuideForm />,
      },
    ],
  },
]);
