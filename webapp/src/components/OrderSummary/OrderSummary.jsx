import React from "react";
import "./orderSummary.scss";
import { useTranslation } from "react-i18next";
import Button from "../Button";
import { Link } from "react-router-dom";
import { useCheckout } from "@stripe/react-stripe-js";

import { loadStripe } from "@stripe/stripe-js";
const OrderSummary = ({
  locale = "default",
  formatStyle = { style: "currency", currency: "USD" },
  originalPrice,
  savings = 0,
  onCheckout,
  ...rest
}) => {
  const { t } = useTranslation();

  // const { lineItems, taxAmounts, discountAmounts, shipping, total } =
  //   useCheckout();
  return (
    <div className="order_summary" {...rest}>
      <h6 className="title">{t("common.cart.order_summary.title")}</h6>
      <div className="order_info">
        <span className="name">
          {t("common.cart.order_summary.original_price")}
        </span>
        <span className="value">
          {Intl.NumberFormat(locale, formatStyle).format(originalPrice)}
        </span>
      </div>
      <div className="order_info savings">
        <span className="name">{t("common.cart.order_summary.savings")}</span>
        <span className="value">
          {Intl.NumberFormat(locale, formatStyle).format(savings * -1)}
        </span>
      </div>
      <hr />
      <div className="total_info">
        <span className="name">{t("common.cart.order_summary.total")}</span>
        <span className="value">
          {Intl.NumberFormat(locale, formatStyle).format(
            originalPrice - savings
          )}
        </span>
      </div>
      <Button
        onClick={onCheckout}
        text={t("common.cart.order_summary.proceed_to_checkout")}
      />
      <Link to="/">
        <span>{t("common.cart.order_summary.or_of_continue_shopping")}</span>{" "}
        {t("common.cart.order_summary.continue_shopping")}
      </Link>
    </div>
  );
};

export default OrderSummary;
