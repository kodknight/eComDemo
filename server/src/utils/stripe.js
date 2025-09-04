import Stripe from "stripe";
import dotenv from "dotenv";
dotenv.config({ path: [".env.dev", ".env"] });
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const getStripeObj = (product,quantity, currency = "usd") => {

  return {
    price_data: {
      currency,
      unit_amount: Math.round(product.price*100),
      product_data: {
        name: product.name,
        images: [product.imageURL],
      },
    },
    quantity,
  };
};

const createCoupon = async (discount) => {
  const coupon = stripe.coupons.create({
    percent_off: discount,
    duration: "once",
  });

  return coupon;
};

export { stripe as default, getStripeObj, createCoupon };
