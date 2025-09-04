import { Router } from "express";
import { addTocart, getCartProducts, removeFromCart, updateProductQty } from "../controllers/cart.js";
import { protectRoute } from "../middlewares/auth.js";

const cartRouter = Router();

cartRouter.get("/", protectRoute, getCartProducts);
cartRouter.patch("/:productId",protectRoute, updateProductQty);
cartRouter.post("/", protectRoute, addTocart);
cartRouter.delete("/:productId", protectRoute, removeFromCart);

export default cartRouter;
