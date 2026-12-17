import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../pages/Home";
import Catalog from "../pages/Catalog";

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
    ],
  },
]);
