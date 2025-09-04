import { Router } from "express";
import { adminRoute, protectRoute } from "../middlewares/auth.js";
import { getAnalytics } from "../controllers/analytics.js";

const analyticsRouter = Router();

analyticsRouter.get("/", protectRoute, adminRoute, getAnalytics);

export default analyticsRouter;
