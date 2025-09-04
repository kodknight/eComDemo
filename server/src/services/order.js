import mongoose from "mongoose";
import RedisDB from "../data/dbs/redisDB.js";
import Order from "../models/order.js";
import Product from "../models/product.js";
import stripe, { createCoupon, getStripeObj } from "../utils/stripe.js";
import couponService from "./coupon.js";
import productService from "./product.js";

const checkout = async (user, checkoutProducts, couponCode) => {
  const producstIds = checkoutProducts.map(
    (checkoutProduct) => checkoutProduct.id
  );
  const products = await productService.getBy({ _id: { $in: producstIds } });

  let totalAmount = products.reduce(
    (totalAmount, product, productIndex) =>
      Math.round(
        (totalAmount += product.price * checkoutProducts[productIndex].quantity)
      ),
    0
  );

  const stripeItems = products.map((product, productIndex) =>
    getStripeObj(product, checkoutProducts[productIndex].quantity)
  );

  const { coupon, isValid } = await couponService.isValidCoupon(couponCode);
  if (coupon && isValid) {
    totalAmount -= Math.round((totalAmount * coupon.discount) / 100);
  }

  const checkout = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: stripeItems,
    mode: "payment",
    success_url: `${process.env.FRONT_END_URI}/checkout?purchase_succeed=true&session={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.FRONT_END_URI}/checkout?purchase_succeed=false`,
    discounts: coupon
      ? [{ coupon: (await createCoupon(coupon.discount)).id }]
      : [],
  });
  const checkoutMetadata = {
    userId: user._id.toString(),
    couponId: coupon?._id || "",
    products: checkoutProducts,
  };
  
  const sessionId = checkout.id;
  RedisDB.store(`checkout:${sessionId}`, JSON.stringify(checkoutMetadata));

  return { checkout, totalAmount };
};

const checkoutSuccess = async (user,sessionId) => {
  let success = false;

  const checkoutMetadata = JSON.parse(
    await RedisDB.load(`checkout:${sessionId}`)
  );
  
  if (checkoutMetadata) {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === "paid") {
      if (checkoutMetadata?.couponId) {
        const coupon = await couponService.getOneBy({
          _id: checkoutMetadata?.couponId,
        });
        coupon.isActive = false;
        await coupon.save();
      }
      Order.create({
        user: checkoutMetadata.userId,
        products: checkoutMetadata.products.map((product) => ({
          product: product.id,
          quantity: product.quantity,
        })),
        totalAmount: session.amount_total / 100,
        coupon: checkoutMetadata?.couponId || null,
        stripeSessionId:sessionId,
      });
      await RedisDB.delete(`checkout:${sessionId}`);
      user.cartItems=[]
      await user.save()
      success=true
    }
  }

  return success;
};

const orderService = {
  checkout,
  checkoutSuccess,
};

export default orderService;
