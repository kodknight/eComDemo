import { Router } from "express";
import { changeUserPassword, changeUserRole, fetch, getRoles } from "../controllers/user.js";
import { adminRoute, protectRoute } from "../middlewares/auth.js";

const userRouter=Router()

userRouter.get("/",protectRoute,adminRoute,fetch)
userRouter.get("/roles",protectRoute,adminRoute,getRoles)
userRouter.patch("/password",protectRoute,adminRoute,changeUserPassword)
userRouter.patch("/roles",protectRoute,adminRoute,changeUserRole)
export default userRouter;