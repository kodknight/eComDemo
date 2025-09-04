import "./coupon.scss";
import { useTranslation } from "react-i18next";

import Button from "../Button";
import { useState } from "react";

const Coupon = ({ code, reduction = 0,isValid, locale = "default",onApplyCoupon }) => {
  const { t } = useTranslation();
  const [couponCode,setCouponCode]=useState(code)

  const [isCouponInfoVisible,setCouponInfoVisible]=useState(false)
  const onApplyCouponWrapper = () => {
    onApplyCoupon(couponCode)
    setCouponInfoVisible(true)
  };
  return (
    <div className="coupon">
      <span className="question">{t("common.cart.coupon.question")}</span>
      <input name="coupon" type="text" value={couponCode||""} onChange={(changeEvent)=>setCouponCode(changeEvent.currentTarget.value)}/>
      <Button
        onClick={onApplyCouponWrapper}
        text={t("common.cart.coupon.apply_coupon")}
      />
      {isCouponInfoVisible&&<div className="coupon_info">
        <h6 className="title">{t("common.cart.coupon.available_coupon")}</h6>
        <p className={!isValid?"inactive":null}>
          {code?<><span >{code}</span>
         &nbsp;|&nbsp;
          {Intl.NumberFormat(locale, {
            style: "percent",
            minimumFractionDigits: 0,
            maximumFractionDigits: 3,
          }).format(reduction > 1 ? reduction / 100 : reduction)}
          &nbsp;{t("common.cart.coupon.reduction")}
          </>:t("common.cart.coupon.invalid_coupon")}
        </p>
      </div>}
    </div>
  );
};

export default Coupon;
