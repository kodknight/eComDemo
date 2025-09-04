import React, { useEffect } from "react";
import auth from "./client/auth";

import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
import { ToastProvider } from "./contexts/ToastContext";

export const App = () => {
  const authDispatch = useDispatch();

  useEffect(() => {
    authDispatch(auth.getProfile());
  }, []);
  return (
    <ToastProvider>
      <Outlet />
    </ToastProvider>
  );
};
