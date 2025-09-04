import { resMsg } from "../utils/formatter.js";
import orderService from "../services/order.js";

export const createCheckoutSession = async (req, res) => {
  const { products, coupon_code: couponCode=null } = req.body;
  if (!Array.isArray(products) || !products.length)
    res
      .status(400)
      .json(resMsg({ message: req.t("errors.validation_failed") }));

  const { checkout, totalAmount } = await orderService.checkout(
    req.user,
    products,
    couponCode
  );

  res.json(
    resMsg({
      success: true,
      data: {
        id: checkout.id,
        client_secret: checkout.client_secret,
        totalAmount: totalAmount,
      },
    })
  );
};

export const checkoutSuccess = async (req, res) => {
  const { session_id: sessionId } = req.body;
  const success = await orderService.checkoutSuccess(req.user,sessionId);
  res.json(resMsg({ status: success }));
};
