import mongoose from "mongoose";
const hidePrivateFields = function (doc, ret, options) {
  const {
    imageURL: image_url,
    createdAt:created_at,
    updatedAt: updated_at,
    __v,
    _id: id,
    ...rest
  } = ret;

  return { id, image_url,created_at, updated_at, ...rest };
};
const categorySchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    imageURL: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: hidePrivateFields,
    },
    toObject: {
      transform: hidePrivateFields,
    },
  }
);

const Category = mongoose.model("Category", categorySchema);
export default Category;
