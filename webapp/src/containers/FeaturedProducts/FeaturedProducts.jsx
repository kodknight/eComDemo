import "./FeaturedProducts.scss";
import { useTranslation } from "react-i18next";
import Product from "../../components/Product";
import { TitledPane } from "../../components/TitledPane";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import productsApi from "../../client/products";
import { LuThumbsUp } from "react-icons/lu";
import { NotFound } from "../../components/NotFound";
import { RequestStatus } from "../../utils/requestEnum";

function FeaturedProducts({ title, titlePosition, isStretched = false }) {
  const productsDispatch = useDispatch();
  const {
    data: featuredProducts,
    status,
    error,
  } = useSelector((state) => state.products.featuredProducts);
  const { t } = useTranslation();
  useEffect(() => {
    if (!featuredProducts) productsDispatch(productsApi.getFeatured());
  }, []);

  return (
    <>
      <TitledPane className="featured-products" header={title}>
        {status !== RequestStatus.LOADING ? (
          featuredProducts?.length ? (
            <footer className="items">
              {featuredProducts.map((product, index) => (
                <Product
                  key={product.id}
                  product={product}
                  isStretched={isStretched}
                ></Product>
              ))}
            </footer>
          ) : (
            <NotFound
              title={t("common.empty_list.title")}
              desc={t("common.empty_list.desc", { item: "featured" })}
            >
              <LuThumbsUp />
            </NotFound>
          )
        ) : (
          <footer className="items">
            {Array.from({ length: 4 }).map((value, index) => (
              <Product key={index} isLoading={true}></Product>
            ))}
          </footer>
        )}
      </TitledPane>
    </>
  );
}

export default FeaturedProducts;
