import productService from "../services/product.js";
import { resMsg } from "../utils/formatter.js";
import path from "path";
export const fetch = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const products = await productService.fetch(page, limit);

  res.status(200).send(
    resMsg({
      success: true,
      data: products,
      message: req.t("errors.not_found", {
        resource: "Products",
      }),
    })
  );
};

export const getFeaturedProducts = async (req, res) => {
  const featuredProducts = await productService.getFeaturedProducts();

  res.status(200).send(resMsg({ success: true, data: featuredProducts }));
};

export const toggleFeatured = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await productService.toggleFeature(id);
    if (!product)
      return res.status(404).send(
        resMsg({
          error: req.t("errors.not_found", {
            resource: "Product",
          }),
        })
      );
    productService.refreshFeaturedProducts();
    res
      .status(200)
      .send(
        resMsg({
          success: true,
          message: req.t("success.update", { ressource: "Product" }),
          data: product,
        })
      );
  } catch (error) {
    console.error(error.message);

    res
      .status(500)
      .json(resMsg({ error: req.t("errors.create", { resource: "Product" }) }));
  }
};

export const getRecommendedProducts = async (req, res) => {
  const recommendedProducts = await productService.getRecommendedProducts(
    parseInt(req.query.total || 3)
  );
  if (!recommendedProducts.length)
    return res.status(404).send(
      resMsg({
        message: req.t("errors.not_found", {
          resource: "Recommended Products",
        }),
      })
    );
  res.status(200).send(resMsg({ success: true, data: recommendedProducts }));
};
export const getProductsByCategory = async (req, res) => {
  const { category } = req.params;

  const categorizedProducts = await productService.getProductsByCategory(
    category
  );
  res.status(200).send(resMsg({ success: true, data: categorizedProducts }));
};

export const createProduct = async (req, res) => {
  const {
    name,
    desc,
    price,
    category,
    is_featured: isFeatured = false,
  } = req.body;
  let { path: imageURL } = req.file;
  const basePath = process.env.PUBLIC_FOLDER_BASE;

  imageURL = path.relative(basePath, imageURL);
  try {
    await productService.create(
      name,
      desc,
      price,
      imageURL,
      category,
      isFeatured
    );
    res.status(200).json(
      resMsg({
        success: true,
        message: req.t("success.created", { resource: "Product" }),
      })
    );
  } catch (error) {
    console.error(error.message);

    res
      .status(500)
      .json(resMsg({ error: req.t("errors.create", { resource: "Product" }) }));
  }
};

export const deleteProduct = async (req, res) => {
  const productId = req.params.id;
  try {
    const product = await productService.remove(productId);
    if (product) {
      await productService.refreshFeaturedProducts();
      res.status(200).json(
        resMsg({
          success: true,
          message: req.t("success.delete", { resource: "Product" }),
          data: product,
        })
      );
    } else throw Error(req.t("errors.delete", { resource: "Product" }));
  } catch (error) {
    res.status(500).json(
      resMsg({
        error: req.t("errors.delete", { resource: "Product" }),
        isSystemError: false,
      })
    );
  }
};
