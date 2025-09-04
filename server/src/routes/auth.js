import { Router } from "express";
import { getProfile, login, logout, refreshToken, signup } from "../controllers/auth.js";
import { protectRoute } from "../middlewares/auth.js";

const authRouter=Router()

authRouter.post("/signup",signup)
authRouter.post("/login",login)
authRouter.post("/logout",logout)
authRouter.post("/refresh",refreshToken)
authRouter.get("/profile",protectRoute,getProfile)


export default authRouter;