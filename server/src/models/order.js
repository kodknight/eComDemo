import mongoose from "mongoose";

const orderSchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true,
  },
  products: [
    {
      product: {
        type: mongoose.Schema.ObjectId,
        ref: "Product",
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
        min: 1,
      },
      // price: {
      //   type: Number,
      //   min: 0,
      //   required: true,
      // },
    },
  ],
  totalAmount: {
    type: Number,
    min: 0,
    required: true,
  },
    coupon: 
      {
        type: mongoose.Schema.ObjectId,
        ref: "Coupon",
      },
    
  stripeSessionId: {
    type: String,
    unique: true,
    required: true,

  },
},{
  timestamps:true
});

const Order = mongoose.model("Order", orderSchema);

export default Order;
