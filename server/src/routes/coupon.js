import { Router } from "express";
import { adminRoute, protectRoute } from "../middlewares/auth.js";
import { createCoupon, deleteCoupon, fetch, isValidCoupon } from "../controllers/coupon.js";

const couponRouter=Router()
couponRouter.get("/",protectRoute,adminRoute,fetch)
couponRouter.get("/:couponCode",protectRoute,isValidCoupon)
couponRouter.post("/",protectRoute,adminRoute,createCoupon)
couponRouter.delete("/:couponId",protectRoute,adminRoute,deleteCoupon)

export default couponRouter;