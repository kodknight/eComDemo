import React, { useEffect, useState } from "react";

import Nav from "../containers/Nav";
import { TitledPane } from "../components/TitledPane";
import StatsCards from "../containers/StatsCards/StatsCards";
import { LuUsers, LuBoxes, LuHandCoins, LuShoppingCart } from "react-icons/lu";
import { useTranslation } from "react-i18next";
import LineChartUi from "../components/LineChart";
import { Line } from "recharts";
import { useDispatch, useSelector } from "react-redux";
import {default as analyticsApi} from "../client/analytics";
export const Dashboard = () => {
  const { t } = useTranslation();
  const analyticsDispatch = useDispatch();
  const {aggAnalytics,dailyAnalytics, isLoading, error} = useSelector((state) => state.analytics);

  useEffect(() => {
    analyticsDispatch(analyticsApi.getAll());
  }, []);

  
  return (
    <>
      <Nav />
      <TitledPane header={"analytics"}>
        <div className="dashboard">
          <StatsCards isLoading={isLoading}
            cards={[
              {
                title: t("dashboard.stats.users"),
                value: new Intl.NumberFormat().format(aggAnalytics.users_count),
                icon: LuUsers,
              },
              {
                title: t("dashboard.stats.products"),
                value: new Intl.NumberFormat().format(aggAnalytics.products_count),
                icon: LuBoxes,
              },
              {
                title: t("dashboard.stats.sales"),
                value: new Intl.NumberFormat().format(aggAnalytics.orders_count||0),
                icon: LuShoppingCart,
              },
              {
                title: t("dashboard.stats.revenue"),
                value: new Intl.NumberFormat("en", {
                  style: "currency",
                  currency: "eur",
                }).format(aggAnalytics.total_revenue||0),
                icon: LuHandCoins,
              },
            ]}
          ></StatsCards>
          <LineChartUi xAxisKey="sale" yAxisKey="revenue" data={dailyAnalytics}>
           {!isLoading&&<> <Line
              type="monotone"
              dataKey={t("dashboard.chart.sales")}
              stroke="#8884d8"
              activeDot={{ r: 8 }}
            />
            <Line type="monotone" dataKey={t("dashboard.chart.revenue")} stroke="#82ca9d" /></>}
          </LineChartUi>
        </div>
      </TitledPane>
    </>
  );
};
