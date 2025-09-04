import Category from "../models/category.js";

export const fetch = async (page=0,limit=10) => {
  console.log(limit);
  
  const catgeories = await Category.find().skip(limit*page).limit(limit);
  return catgeories;
};

export const create = async (name, imageURL) => {
  const category= await Category.create({
    name,
    imageURL
  });
  return category
};

export const remove = async (id) => {
  return await Category.findOneAndDelete({ _id:id });
};

export const updateImage = async (
  name,
  imageURL,
  category,
  isFeatured
) => {
  return await Category.updateOne({
    name,
    description,
    price,
    imageURL,
    category,
    isFeatured,
  });
};
const categoryService = { fetch, create, remove, updateImage };
export default categoryService;
