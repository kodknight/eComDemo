import { Router } from "express";
import {
  createCategory,
  deleteCategory,
  fetch,
} from "../controllers/category.js";
import uploader from "../utils/uploader.js";


const categoryRouter = Router();
categoryRouter.get("/", fetch);
categoryRouter.delete("/:id", deleteCategory);
categoryRouter.post("/",uploader.single("image"), createCategory);
export default categoryRouter;
