import React from "react";
import StatsCard from "../../components/StatsCard";
import "./StatsCards.scss";

const StatsCards = ({ cards, isLoading, ...rest }) => {
  return (
    <div className="stats-cards" {...rest}>
      {cards.map((card,index) => (
        <StatsCard
          key={index}
          isLoading={isLoading}
          title={card.title}
          value={card.value}
          Icon={card.icon}
        ></StatsCard>
      ))}
    </div>
  );
};

export default StatsCards;
