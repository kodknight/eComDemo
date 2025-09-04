import mongoose from "mongoose";
import bcrypt from "bcrypt";
import Role from "../utils/enums/Roles.js";

const hidePrivateFields = function (doc, ret, options) {
  const { password, __v, createdAt:created_at,_id:id,cartItems:cart_items,updatedAt:updated_at, ...rest } = ret;

  return { id,...rest,cart_items,created_at,updated_at };
};
const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is Required"],
    },
    email: {
      type: String,
      required: [true, "Email is Required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is Required"],
      minlength: [6, "Password must be at least 6 chars long"],
    },
    cartItems: [
      {
        quantity: { type: Number, default: 1 },
        product: {
          type: mongoose.Schema.ObjectId,
          ref: "Product",
        },
      },
    ],
    role: {
      type: String,
      enum: Object.values(Role).filter(
          (val, index) => val !== Role.SUPER_ADMIN
        ),
      
      default: "customer",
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
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

UserSchema.methods.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};
const User = mongoose.model("User", UserSchema);
export default User;
