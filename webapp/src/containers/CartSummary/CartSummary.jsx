import React, { useEffect, useState } from "react";
import { TitledPane } from "../../components/TitledPane";
import OrderSummary from "../../components/OrderSummary";
import { useTranslation } from "react-i18next";
import Coupon from "../../components/Coupon/Coupon";
import "./cartSummary.scss";
import CartProduct from "../../components/CartProduct/CartProduct";
import { useDispatch, useSelector } from "react-redux";
import { NotFound } from "../../components/NotFound/NotFound";
import { LuShoppingCart } from "react-icons/lu";
import carts from "../../client/carts";
import { clearCartItems } from "../../reducers/cartReducer";
import coupons from "../../client/coupons";
import orders from "../../client/orders";
import { loadStripe } from "@stripe/stripe-js";
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PRIVATE_KEY);

const CartSummary = () => {
  const { data: checkout } = useSelector((state) => state.orders.checkout);
  const { t } = useTranslation();
  const cartDispatch = useDispatch();
  // const elements = useElements();

  const onCheckout = (clickEvent) => {
    cartDispatch(
      orders.checkout({
        products: cartItems.map((cartItem) => ({
          quantity: cartItem.quantity,
          id: cartItem.product.id,
        })),
        couponCode: coupon?.code,
      })
    );
  };

  useEffect(() => {
    const redirectToCheckout = async () => {
      if (checkout) {
        const stripe = await stripePromise;

        const { error } = await stripe.redirectToCheckout({
          sessionId: checkout.id,
        });

        if (error) {
          console.error("Stripe redirect error:", error.message);
        }
      }
    };

    redirectToCheckout();
  }, [checkout]);
  const [originalPrice, setOriginalPrice] = useState(0);
  // const [coupon, setCoupon] = useState({code:"GIFT-455",disocount:100,isActive:true});

  const {
    data: cartItems,
    status,
    error,
  } = useSelector((state) => state.cart.cartItems);

  const {
    data: coupon,
    status: couponStatus,
    error: couponError,
  } = useSelector((state) => state.coupons.coupon);

  useEffect(() => {
    cartDispatch(clearCartItems());
    cartDispatch(carts.getAll());
  }, []);

  const onApplyCoupon = (value) => {
    cartDispatch(coupons.validate(value));
  };

  useEffect(() => {
    setOriginalPrice(
      cartItems?.reduce(
        (sum, cartItem) => sum + cartItem.product.price * cartItem.quantity,
        0
      ) || 0
    );
  }, [cartItems]);

  return (
    <TitledPane header={t("common.cart.title")}>
      <div className="cart">
        <div className="cart_products">
          {cartItems?.length ? (
            cartItems.map((cartItem) => (
              <CartProduct
                key={cartItem.product.id}
                quantity={cartItem.quantity}
                product={cartItem.product}
              />
            ))
          ) : (
            <NotFound
              title={t("common.cart.empty_list.title")}
              desc={t("common.cart.empty_list.desc")}
            >
              <LuShoppingCart />
            </NotFound>
          )}
        </div>
       
        {cartItems?.length>0&&<div className="cart_info">
          <Coupon
            code={coupon?.code}
            reduction={coupon?.discount}
            isValid={coupon?.is_valid_coupon}
            /*{...coupon}*/ onApplyCoupon={onApplyCoupon}
          />
          <OrderSummary
            onCheckout={onCheckout}
            originalPrice={originalPrice}
            savings={
              coupon?.is_valid_coupon
                ? (originalPrice * coupon.discount) / 100
                : 0
            }
          />
        </div>}
      </div>
    </TitledPane>
  );
};

export default CartSummary;
