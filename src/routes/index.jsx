import { createBrowserRouter } from "react-router";
import ProductListPage from "../pages/product-list/list";
import MainLayout from "../layout/list/main-layout";
import ProductDetailsPage from "../pages/product-details/view";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: ProductListPage,
      },
      {
        path: "product-details/:id",
        Component: ProductDetailsPage,
      },
    ],
  },
]);
