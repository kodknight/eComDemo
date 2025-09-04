import React from "react";
import ReactDOM from "react-dom/client";
import "./assets/styles/global.scss";

import "./i18n/"; // <- import your i18n config

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import reportWebVitals from "./reportWebVitals";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import Home from "./pages/Home";
import Category from "./pages/Category";
import { Provider } from "react-redux";
import { store } from "./utils/store";
import SignOut from "./pages/SignOut";
import { Dashboard } from "./pages/Dashboard";
import { NotFound } from "./components/NotFound";
import { LuFileX2 } from "react-icons/lu";
import ErrorBoundary from "./components/ErrorBoundary";
import { App } from "./app";
import { AdminProducts } from "./pages/AdminProducts";
import { AdminUsers } from "./pages/AdminUsers";
import ProductCreator from "./containers/ProductCreator";
import { ProductList } from "./containers/ProductList";
import { AdminCategories } from "./pages/AdminCategories";
import CategoriesList from "./containers/AdminCategoriesList";
import CategoriesCreator from "./containers/AdminCategoryCreator";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // <React.StrictMode>
  <ErrorBoundary>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route element={<App />}>
            <Route index element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />

            <Route path="admin">
              <Route
                index
                element={<Navigate to="/admin/dashboard" replace />}
              />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="products" element={<AdminProducts />}>
                <Route index element={<ProductList />} />

                <Route path="create" element={<ProductCreator />} />
              </Route>
              <Route path="categories" element={<AdminCategories />}>
                <Route index element={<CategoriesList />} />
                <Route path="create" element={<CategoriesCreator />} />
              </Route>
            </Route>

            <Route path="/category/:name" element={<Category />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signout" element={<SignOut />} />
            <Route
              path="*"
              element={
                <NotFound
                  title="404 error"
                  desc="The requested page was not found on this server."
                >
                  <LuFileX2 />
                </NotFound>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  </ErrorBoundary>
  // </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
