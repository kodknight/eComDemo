import mongoose from "mongoose";
const hidePrivateFields = function (doc, ret, options) {
  const { imageURL:image_url , isFeatured:is_featured,createdAt,updatedAt:updated_at,__v,_id:id, ...rest } = ret;

  return {id,image_url , is_featured, updated_at,...rest };
};
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, ""],
      unique:true
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      min: 0,
      required: [true, ""],
    },
    imageURL: {
      type: String,
      required: [true, ""],
    },
    category: {
      type: mongoose.Schema.ObjectId,
      ref:"Category",
    },
    isFeatured: {
      type: Boolean,
      default: false,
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

const Product = mongoose.model("Product", productSchema);


export { Product as default };
