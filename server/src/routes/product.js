import { Router } from "express";
import { createProduct, deleteProduct, fetch, getFeaturedProducts, getProductsByCategory, getRecommendedProducts, toggleFeatured} from "../controllers/product.js";
import { adminRoute, protectRoute } from "../middlewares/auth.js";
import uploader from "../utils/uploader.js";
const productRouter=Router()

productRouter.get("/",protectRoute,adminRoute,fetch)
productRouter.get("/recommendations",protectRoute,getRecommendedProducts)
productRouter.get("/category/:category",getProductsByCategory)

productRouter.get("/featured",getFeaturedProducts)

productRouter.patch("/:id",protectRoute,adminRoute,toggleFeatured)
productRouter.post("/",protectRoute,adminRoute,uploader.single('image'),createProduct)
productRouter.delete("/:id",protectRoute,adminRoute,deleteProduct)


export default productRouter;