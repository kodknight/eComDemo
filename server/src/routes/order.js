import { Router } from "express";
import { checkoutSuccess, createCheckoutSession } from "../controllers/order.js";
import { protectRoute } from "../middlewares/auth.js";

const orderRouter=Router()
orderRouter.post("/checkout",protectRoute,createCheckoutSession)
orderRouter.post("/checkout-success",protectRoute,checkoutSuccess)

export default orderRouter;