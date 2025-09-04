import React, { useState } from "react";
import IconButton from "../IconButton";
import { LuTrash2 } from "react-icons/lu";
import "./cartProduct.scss";
import { useDispatch } from "react-redux";
import carts from "../../client/carts";
const CartProduct = ({
  quantity=1,
  product: {
    id: productId,
    name,
    price,
    description: desc,
    image_url: imageUrl,
  },
  locale = "default",
  ...rest
}) => {
  const [_quantity,setQuantity]=useState(quantity)
  const cartDispatch = useDispatch();
  const onDeleteProduct = () => {
    cartDispatch(carts.removeFromCart(productId));
  };
  const onQuantityChange = (changeEvent) => {
    const value=Number(changeEvent.currentTarget.value);    
    setQuantity(value)
    cartDispatch(carts.updateQuatity({productId,quantity:value}));
  };
  return (
    <div className="cart_product" {...rest}>
      <div className="product_info">
        <img alt="" src={`${process.env.REACT_APP_BACKEND}/${imageUrl}`} />
        <div className="product_details">
          <h6>{name}</h6>
          <p className="desc">{desc}</p>
          <span className="price">
            {Intl.NumberFormat(locale, {
              style: "currency",
              currency: "usd",
            }).format(price)}
          </span>
        </div>
      </div>
      <div className="cart_info">
        <input name="quantity" value={_quantity} type="number" onChange={onQuantityChange}/>
        <IconButton Icon={LuTrash2} onClick={onDeleteProduct} />
      </div>
    </div>
  );
};

export default CartProduct;
