import cartService from "../services/cart.js";
import { resMsg } from "../utils/formatter.js";

export const getCartProducts = async (req, res) => {
  const user = req.user;
  const { count = false } = req.query;
  const cart = await cartService.getCartProducts(user, count);
  res.status(200).send(resMsg({ success: true, data: cart }));
};
export const updateProductQty = async (req, res) => {
  const { productId } = req.params;
  const { quantity } = req.body;

  const user = req.user;
  const productItem = await cartService.updateQuantity(
    user,
    productId,
    quantity
  );

  if (productItem)
    res.status(200).send(resMsg({ success: true, data: productItem }));
  else
    res.status(200).send(
      resMsg({
        error: req.t("errors.not_found", { resource: "Product Item" }),
      })
    );
};
export const removeFromCart = async (req, res) => {
  const { productId } = req.params;
  const user = req.user;

  const isItemRemoved = await cartService.removeFromCart(user, productId);
  if (isItemRemoved)
    res.status(200).send(
      resMsg({
        success: true,
        message: req.t("success.delete", { resource: "Product items" }),
        data: { id: productId },
      })
    );
  else
    res.status(404).send(
      resMsg({
        message: req.t("errors.not_found", { resource: "Product item" }),
      })
    );
};
export const addTocart = async (req, res) => {
  const productId = req.body.id;
  const user = req.user;
  const productItem = await cartService.addTocart(user, productId);
  res.status(200).send(resMsg({ success: true, data: productItem }));
};
