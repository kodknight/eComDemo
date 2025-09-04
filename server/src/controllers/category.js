import categoryService from "../services/category.js";
import { resMsg } from "../utils/formatter.js";
import path from "path";
export const fetch = async (req, res) => {
  const { page = 0, limit = 10 } = req.query;
  const categories = await categoryService.fetch(page, limit);
  res.status(200).send(resMsg({ success: true, data: categories }));
};
export const createCategory = async (req, res) => {
  const { name } = req.body;

  let { path: imageURL } = req.file;
  const basePath = "public";

  imageURL = path.relative(basePath, imageURL);
  const category = await categoryService.create(name, imageURL);
  if (category)
    res
      .status(200)
      .send(
        resMsg({
          success: true,
          data: category,
          message: req.t("success.create", { resource: "category" }),
        })
      );
    else
    res.status(500).json(
      resMsg({
        error: req.t("errors.create", { resource: "category" }),
      }))
};

export const deleteCategory = async (req, res) => {
  const { id: categoryId } = req.params;
  const category = await categoryService.remove(categoryId);
  if (category) {
    res.status(200).json(
      resMsg({
        success: true,
        message: req.t("success.delete", { resource: "category" }),
        data: category,
      })
    );
  } else
    res.status(500).json(
      resMsg({
        error: req.t("errors.delete", { resource: "category" }),
      })
    );
};
