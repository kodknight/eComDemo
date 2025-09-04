import React from "react";
import "./StatsCard.scss";
import { Skeleton } from "../Skeleton";

const StatsCard = ({ title, value, Icon, isLoading, ...rest }) => {
  return (
    <div className="stats-card" {...rest}>
      <main className="content">
        {!isLoading ? (
          <>
            <h6>{title}</h6>
            <h5>{value}</h5>
          </>
        ) : (
          <>
            <h6><Skeleton /></h6>
            <h5><Skeleton /></h5>
          </>
        )}
      </main >
      <Icon className="icon" />
    </div>
  );
};

export default StatsCard;
