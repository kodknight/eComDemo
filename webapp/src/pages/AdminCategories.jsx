import Nav from "../containers/Nav";
import ErrorBoundary from "../components/ErrorBoundary";
import { Outlet, useLocation } from "react-router-dom";
import { LuPlus, LuTableProperties } from "react-icons/lu";
import { useEffect, useState } from "react";
import HoverButton from "../components/HoverButton";

export const AdminCategories = () => {
  const location = useLocation();
  const [link, setLink] = useState();
  const [isCreatorVisible, setCreatorVisible] = useState();

  useEffect(() => {
    if (location.pathname.endsWith("categories")) {
      setLink("./create");
      setCreatorVisible(false);
    } else {
      setLink(".");
      setCreatorVisible(true);
    }
  }, [location]);
  return (
    <>
      <Nav />
      <ErrorBoundary>
          <Outlet />
        <HoverButton
          Icon={isCreatorVisible?LuTableProperties:LuPlus}
          type="link"
          link={link}
        />
      </ErrorBoundary>
    </>
  );
};
