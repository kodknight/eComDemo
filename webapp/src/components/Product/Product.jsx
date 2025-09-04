import React, { useEffect } from "react";
import Button from "../Button";
import { useTranslation } from "react-i18next";
import { LuShoppingCart } from "react-icons/lu";

import "./product.scss";
import { Link } from "react-router-dom";
import { Skeleton } from "../Skeleton";
import { useDispatch } from "react-redux";
import carts from "../../client/carts";
function Product({ product, isLoading, isStretched = false, ...rest }) {
  const { t } = useTranslation();
  const cartDispatch=useDispatch()

  const onAddToCart=(clickEvent)=>{
    cartDispatch(carts.addToCart(product.id))    
  }
  return (!isLoading ? 
    <Link to={product.url} className="product" {...rest}>
      <header>
        <img
          className="img"
          src={process.env.REACT_APP_BACKEND + "/" + product.image_url}
        />
      </header>
      <footer>
        <h3>{product.name}</h3>
        <h2 data-before="$">{product.price}</h2>
        <Button
          className={isStretched ? "stretched" : ""}
          onClick={onAddToCart}
          Icon={LuShoppingCart}
          text={t("common.addToCart")}
        />
      </footer>
    </Link>
   : 
    <div className="product" {...rest}>
      <header>
        <Skeleton className="img" />
      </header>
      <footer>
        <h3>
          <Skeleton direction="left" /> <br />
        </h3>
        <h2>
          <Skeleton direction="left" />
          <br />
        </h2>
        <Skeleton
          direction="left"
          className={isStretched ? "stretched" : ""}
          height="2em"
          width="10em"
        />
      </footer>
    </div>
  );
}

export default Product;
