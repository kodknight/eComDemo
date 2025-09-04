import Coupon from "../models/coupon.js";

export const fetch = async ({ page = 1, limit = 10 }) => {
  const coupons = await Coupon.find()
    .skip((page - 1) * 10)
    .limit(limit);
  return coupons;
};

export const getOneBy = async (query) => {
  const coupon = await Coupon.findOne(query);
  return coupon;
};

export const isValidCoupon = async (code) => {
  let isValid = false;
  const coupon = await Coupon.findOne({ code });
  if (coupon) isValid = coupon.isActive && coupon.expiresAt < Date.now();
  
  return { coupon:coupon?.toJSON(), isValid };
};
export const createCoupon = async (code, discount, expiresAt, isActive) => {
  let newCoupon = null;
  newCoupon = await Coupon.create({ code, discount, expiresAt, isActive });

  return newCoupon;
};
export const deleteCoupon = async (couponId) => {
  const deletedCoupon = await Coupon.findByIdAndDelete(couponId);
  return deletedCoupon ? true : false;
};

const couponService = {
  fetch,
  getOneBy,
  isValidCoupon,
  createCoupon,
  deleteCoupon,
};
export default couponService;
