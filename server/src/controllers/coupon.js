import couponService from "../services/coupon.js";
import { resMsg } from "../utils/formatter.js";
import crypto from "crypto";

export const fetch = async (req, res) => {
  const {page=1,limit=10}= req.query
  const coupons = await couponService.fetch(page,limit);
    res.status(200).send(resMsg({ success: true, data: coupons }));
 
};
export const isValidCoupon = async (req, res) => {
    const { couponCode } = req.params;
    const { coupon, isValid } = await couponService.isValidCoupon(couponCode);
    if (coupon)
      res
        .status(200)
        .send(resMsg({ success: true, data: {...coupon,is_valid_coupon: isValid } }));
    else
      res
        .status(200)
        .send(resMsg({ success: false, error: req.t("errors.not_found",{resource:"coupon"}) }));

};
export const createCoupon = async (req, res) => {
  const code = crypto.randomBytes(3).toString("hex");
  const { discount, expires_at: expiresAt, is_active: isActive } = req.body;
  const newCoupon = await couponService.createCoupon(
    code,
    discount,
    expiresAt,
    isActive
  );
  if (newCoupon)
    res.status(201).send(resMsg({ success: true, data: newCoupon }));
  else
    res
      .status(404)
      .send(
        resMsg({ message: req.t("errors.create", { resource: "Coupon" }) })
      );
};
export const deleteCoupon = async (req, res) => {
  const { couponId } = req.params;
  const isDeleted = await couponService.deleteCoupon(couponId);
  if (isDeleted)
    res.status(200).send(
      resMsg({
        success: true,
        message: req.t("success.delete", { resource: "Coupon" }),
      })
    );
  else
    res
      .status(404)
      .send(
        resMsg({ message: req.t("errors.delete", { resource: "Coupon" }) })
      );
};
