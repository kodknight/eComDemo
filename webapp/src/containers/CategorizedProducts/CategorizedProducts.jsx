import { useDispatch, useSelector } from "react-redux";
import "./categorizedProducts.scss";
import { useTranslation } from "react-i18next";
import Product from "../../components/Product";
import { TitledPane } from "../../components/TitledPane";
import products from "../../client/products";
import { useEffect } from "react";
import { NotFound } from "../../components/NotFound";
import { LuPackageSearch } from "react-icons/lu";
import { RequestStatus } from "../../utils/requestEnum";
import { clearCategorizedProductsData } from "../../reducers/productsReducer";

function CategorizedProducts({ category, isStretched = false }) {
  const productsDispatch = useDispatch();
  const { data:categorizedProducts, status, error } = useSelector(
    (state) => state.products.categorizedProducts
  );
  const { t } = useTranslation();
  useEffect(() => {
    productsDispatch(clearCategorizedProductsData())
    productsDispatch(products.getByCategory(category));
  }, []);

  
  return (
    <TitledPane className="category-products" header={category}>
      {status !== RequestStatus.LOADING ? (
        categorizedProducts?.length ? (
          <footer className="items">
            {categorizedProducts?.map((product) => (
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
            desc={t("common.empty_list.desc", { item: "" })}
          >
            <LuPackageSearch />
          </NotFound>
        )
      ) : (
        <footer className="items">
          {Array.from({ length: 4 }).map((value,index) => (
            <Product key={index} isLoading={true}></Product>
          ))}
        </footer>
      )}
    </TitledPane>
  );
}

export default CategorizedProducts;
