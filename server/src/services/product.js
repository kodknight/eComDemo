import RedisDB from "../data/dbs/redisDB.js";
import Category from "../models/category.js";
import Product from "../models/product.js";

export const fetch = async (page=1,limit=10) => {
  
  const products = await Product.find().skip((page-1)*limit).limit(limit).populate("category");
  return products;
};

export const refreshFeaturedProducts = async () => {
  try {
    const featuredProducts = await Product.find({ isFeatured: true });
    if (featuredProducts)
      await RedisDB.client.set(
        "featuredProducts",
        JSON.stringify(featuredProducts)
      );
    return featuredProducts;
  } catch (error) {
    throw error;
  }
};

export const getFeaturedProducts = async () => {
  let featuredProducts = JSON.parse(
    await RedisDB.client.get("featuredProducts")
  );
  if (featuredProducts && featuredProducts.length) return featuredProducts;

  return refreshFeaturedProducts();
};

export const getRecommendedProducts = async (size) => {
  const products = await Product.aggregate([{ $sample: { size: size } }]);
  return products;
};
export const getProductsByCategory = async (category) => {
  const categoryObj = await Category.findOne({ name: category });

  const products = await Product.find({ category: categoryObj._id });

  return products;
};

export const toggleFeature = async (_id) => {
  const product = await Product.findOne({_id});
  if (product) {
    product.isFeatured = !product.isFeatured;
    const updatedProduct = await product.save();    
    return updatedProduct;
  }
  return null;
};
export const getBy = async (property) => {
  const fetchedProduct = await Product.find(property);
  return fetchedProduct;
};

export const create = async (
  name,
  description,
  price,
  imageURL,
  category,
  isFeatured
) => {
  return await Product.create({
    name,
    description,
    price,
    imageURL,
    category,
    isFeatured,
  });
};

export const remove = async (_id) => {
  return await Product.findOneAndDelete({ _id });
};

export const update = async (
  name,
  description,
  price,
  imageURL,
  category,
  isFeatured
) => {
  return await Product.create({
    name,
    description,
    price,
    imageURL,
    category,
    isFeatured,
  });
};
const productService = {
  fetch,
  getFeaturedProducts,
  refreshFeaturedProducts,
  getRecommendedProducts,
  getProductsByCategory,
  getBy,
  create,
  remove,
  update,
  toggleFeature
};
export default productService;
