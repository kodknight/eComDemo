import { isDeepStrictEqual } from "util";

const getCartProducts = async (user, count) => {
  if (!count) return (await user.populate("cartItems.product")).cartItems;
  else return await user.cartItems.length;
};
const updateQuantity = async (user, productId, quantity) => {
  console.log("updateQuantity",productId, typeof(quantity));

  if (quantity === 0) return (await removeFromCart(user, productId));

  const productItem = user.cartItems.find(
    (cartItem) => cartItem.product.toString() === productId
  );

  if (!productItem) return null;
  productItem.quantity = quantity;

  await user.save();
  return productItem;
};
const removeFromCart = async (user, productId) => {
  console.log("removing");
  
  let isRemoved = false;

  if (productId) {
    const filteredItems = user.cartItems.filter(
      (cartItem) => cartItem.product.toString() !== productId
    );
    if (!isDeepStrictEqual(filteredItems, user.cartItems.toObject()))
      isRemoved = true;
    user.cartItems = filteredItems;
    await user.save();
  }
  return isRemoved;
};
const addTocart = async (user, productId) => {
  const productItem = user.cartItems.filter(
    (cartItem) => cartItem.product.toString() === productId
  );

  if (productItem.length) {
    productItem.quantity += 1;
  } else {
    user.cartItems.push({ product: productId });
  }
  await user.save();
  return user.cartItems;
};

const cartService = {
  getCartProducts,
  addTocart,
  updateQuantity,
  removeFromCart,
};
export default cartService;
