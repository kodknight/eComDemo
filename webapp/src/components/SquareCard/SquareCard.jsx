import React from "react";
import "./square-card.scss";
import { Link } from "react-router-dom";
import { Skeleton } from "../Skeleton";
function SquareCard({ category, hook, isLoading }) {
  return !isLoading ? (
    <Link
      to={category.url}
      className="square-card"
      style={{ backgroundImage: `url(${category.image})` }}
    >
      <div to={category.url} className="desc">
        <h6>{category.name}</h6>
        <span>{hook}</span>
      </div>
    </Link>
  ) : (
    <div className="square-card bg-skeleton">
      <div className="desc">
        <h6>
          <Skeleton />
        </h6>
        <span>
          <Skeleton width="6em"/>
        </span>
      </div>
    </div>
  );
}

export default SquareCard;
