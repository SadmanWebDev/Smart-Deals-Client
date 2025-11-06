import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./MainLayout/MainLayout.jsx";
import Home from "./pages/Home/Home.jsx";
import AllProducts from "./pages/AllProducts/AllProducts.jsx";
import MyProducts from "./pages/MyProducts/MyProducts.jsx";
import MyBids from "./pages/MyBids/MyBids.jsx";
import CreateProduct from "./pages/CreateProduct/CreateProduct.jsx";
import ProductDetails from "./pages/ProductDetails/ProductDetails.jsx";
import Login from "./pages/Login/Login.jsx";
import SignUp from "./pages/SignUp/SignUp.jsx";
import AuthProvider from "./Authentication/AuthProvider.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("http://localhost:3000/latest-products")
      },
      {
        path: "all-products",
        Component: AllProducts,
      },
      {
        path: "product/:id",
        Component: ProductDetails,
        loader: ({ params }) =>
          fetch(`http://localhost:3000/product/${params.id}`).then((res) =>
            res.json()
          ),
      },
      {
        path: "my-products",
        Component: MyProducts,
      },
      {
        path: "my-bids",
        Component: MyBids,
      },
      {
        path: "create-product",
        Component: CreateProduct,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "signup",
        Component: SignUp,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>
);
