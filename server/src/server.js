import dotenv from "dotenv";
dotenv.config({ path: [".env.dev", ".env"] });
import cors from "cors"
import express from "express";
import yaml from "yaml";
import fs from "fs";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.js";
import notFound from "./middlewares/notFound.js";
import MongoDB from "./data/dbs/mongoDB.js";
import RedisDB from "./data/dbs/redisDB.js";
import productRouter from "./routes/product.js";
import { i18nextMiddleware } from "./middlewares/i18n.js";
import { resMsg } from "./utils/formatter.js";
import cartRouter from "./routes/cart.js";
import couponRouter from "./routes/coupon.js";
import orderRouter from "./routes/order.js";
import analyticsRouter from "./routes/analytics.js";
import userRouter from "./routes/user.js";
import resolvePath from "./utils/pathResolver.js";
import categoryRouter from "./routes/category.js";

// const file = fs.readFileSync("./configs/config.yaml", "utf8");
// const CONFIG = yaml.parse(file);
const PORT = process.env.PORT || 4000;
const app = express();
app.use(cors({
  origin: process.env.FRONT_END_URI, // frontend origin
  exposedHeaders: ['Location'],
  credentials: true
}));
app.use(i18nextMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const publicPath = resolvePath()

app.use(express.static(publicPath));

app.use("/v1/auth", authRouter);
app.use("/v1/users", userRouter);
app.use("/v1/products", productRouter);
app.use("/v1/carts", cartRouter);
app.use("/v1/coupons", couponRouter);
app.use("/v1/orders", orderRouter);
app.use("/v1/analytics", analyticsRouter);
app.use("/v1/categories", categoryRouter);


app.use(notFound);
app.use((err, req, res, next) => {
  console.error("Express G.ERR:",err);
  
  res.status(500).json(
    resMsg({
      error: req.t("errors.unexpected_error"),
      isSystemError: false,
    })
  );
});

app.listen(PORT, async () => {
  console.log(`Server is listening on port: ${PORT}`);

  try {
    const mongoDB = new MongoDB();
    app.locals.mongoDB = await mongoDB.connectDB();

    const redisDB = new RedisDB();
    app.locals.redisDB = await redisDB.connectDB();
  } catch (error) {
    console.error(error);
    process.exit(0);
  }
});
