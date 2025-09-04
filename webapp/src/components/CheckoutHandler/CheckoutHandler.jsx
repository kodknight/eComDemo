import React, { useEffect } from "react";
import { LuBadgeCheck, LuBadgeX, LuArrowRight } from "react-icons/lu";
import Button from "../Button";
import { useTranslation } from "react-i18next";
import "./checkoutHandler.scss";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import orders from "../../client/orders";

const CheckoutPopup = ({ isSuccess,orderNumber,estimatedDelivery, ...rest }) => {
  const { t } = useTranslation();
  const orderDispatch=useDispatch()
  const [searchParams, setSearchParams]=useSearchParams()
  useEffect(()=>{
    
    if (isSuccess){
      orderDispatch(orders.checkoutSuccess(searchParams.get("session")))
    }
    
  },[])
  return (
    <div className={`checkout ${isSuccess ? "succeed" : "failed"}`} {...rest}>
      {isSuccess ? (
        <LuBadgeCheck className="icon" />
      ) : (
        <LuBadgeX className="icon" />
      )}
      <h4 className="title">
        {t(
          `common.cart.checkout.purchase_${
            isSuccess ? "succeed" : "failed"
          }.title`
        )}
      </h4>
      <p className="desc">
        {t(
          `common.cart.checkout.purchase_${
            isSuccess ? "succeed" : "failed"
          }.message`
        )}
      </p>
      {isSuccess && (
        <p className="call_to_action">
          {t(
            `common.cart.checkout.purchase_${
              isSuccess ? "succeed" : "failed"
            }.call_to_action`
          )}
        </p>
      )}
      <div className="details">
        {!isSuccess ? (
          <p className="call_to_action">
            {t(
              `common.cart.checkout.purchase_${
                isSuccess ? "succeed" : "failed"
              }.call_to_action`
            )}
          </p>
        ) : (
          <>
            <div className="info">
              <span>
                {t(`common.cart.checkout.purchase_succeed.order_number`)}
              </span>
              <span>{orderNumber}</span>
            </div>
            <div className="info">
              <span>
                {t(`common.cart.checkout.purchase_succeed.estimated_delivery`)}
              </span>
              <span>{estimatedDelivery} {t(`common.cart.checkout.purchase_succeed.business_days`)}</span>
            </div>
          </>
        )}
      </div>
      <Link to="/" ><Button
        className="action"
        Icon={LuArrowRight}
        iconDirection="right"
        text={t(
          `common.cart.checkout.purchase_${
            isSuccess ? "succeed" : "failed"
          }.action`
        )}
      /></Link>
    </div>
  );
};

export default CheckoutPopup;
