import mongoose from "mongoose";
const hidePrivateFields = function (doc, ret, options) {
  const {
    __v,
    _id:id,
    expiresAt:expires_at,
    isActive:is_active,
    ...rest
  } = ret;

  return { id,...rest,expires_at,is_active };
};
const couponSchema = mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
    },
    discount: {
      type: Number,
      required: true,
      min: 0,
      max: 90,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    isActive: {
      type: Boolean,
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

const Coupon = mongoose.model("Coupon", couponSchema);

export default Coupon;
