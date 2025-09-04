import React from "react";
import "./skeleton.scss";

export const Skeleton = ({
  className = "",
  type = "square",
  width,
  height,
  size,
  direction = "center",
}) => {
  return (
    <div
      style={{ width: width || size, height: height || size }}
      className={`skeleton ${className} ${
        direction === "center" && "mx-auto"
      } ${direction === "left" && "float-left"} ${
        direction === "right" && "float-right"
      } ${type === "square" ? `rounded-md` : `rounded-full`}`}
    ></div>
  );
};
