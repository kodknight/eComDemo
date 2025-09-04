import React, { useEffect } from "react";
import * as ToastBase from "@radix-ui/react-toast";
import "./toast.scss";
import { LuCircleCheckBig, LuCircleX, LuCircleAlert } from "react-icons/lu";

const Toast = ({ title, desc, duration = 6000, type = ToastTypes.INFO }) => {
  const [isOpen, setOpen] = React.useState(true);
  let { bg, icon } = getIcon();

  function getIcon() {
    switch (type) {
      case ToastTypes.INFO:
        return { bg: "!bg-primary !bg-opacity-20 border-primary", icon: <LuCircleCheckBig /> };
      case ToastTypes.ERROR:
        return { bg: "!bg-error !bg-opacity-20 border-error", icon: <LuCircleX /> };
      case ToastTypes.ALERT:
        return { bg: "!bg-alert !bg-opacity-20 border-alert", icon: <LuCircleAlert /> };
    }
  }

  return (
    <ToastBase.Provider swipeDirection="right" duration={duration}>
      <ToastBase.Root
        open={isOpen}
        onOpenChange={setOpen}
        style={{ display: !isOpen ? "none" : null }}
        className={`content ${bg}`}
      >
        <ToastBase.Title className="title">
          {icon}
          <span>{title || type}</span>
        </ToastBase.Title>
        <ToastBase.Description className="desc">{desc}</ToastBase.Description>
        {/* <ToastBase.Action >
                   <button className="">hide</button>
               </ToastBase.Action> */}
      </ToastBase.Root>
      <ToastBase.Viewport className="toast" />
    </ToastBase.Provider>
  );
};
export const ToastTypes = Object.freeze({
  INFO: "info",
  ALERT: "alert",
  ERROR: "error",
});
export default Toast;
