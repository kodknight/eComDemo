import { LuTrash2 } from "react-icons/lu";
import { Table } from "../../components/Table";
import { ImageText } from "../../components/ImageText";
import { Switch } from "../../components/Switch";
import IconButton from "../../components/IconButton";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Skeleton } from "../../components/Skeleton";
import productsApi from "../../client/products";
import { TitledPane } from "../../components/TitledPane";
import { RequestStatus } from "../../utils/requestEnum";
import { TableRow } from "../../components/Table/Table";
import Toast, { ToastTypes } from "../../components/Toast/Toast";
import { useTranslation } from "react-i18next";
import { clearProductsData } from "../../reducers/productsReducer";

export const ProductList = () => {
  const [fetchProps,setFetchProps]=useState({ page: 1, limit: 2 })
  const { t } = useTranslation();
  const {
    data: products,
    status,
    fetchingDisabled,
    error,
  } = useSelector((state) => state.products.fetch);
  const {
    data: removeData,
    status: removeStatus,
    error: removeError,
    message: removeMessage,
  } = useSelector((state) => state.products.remove);

  const productDispatch = useDispatch();
  useEffect(() => {
    productDispatch(clearProductsData());

    fetchProducts();
  }, []);

  // useEffect(() => {
  //   if (error) throw Error(error);
  // }, [error]);
  const fetchProducts = () => {
    productDispatch(productsApi.fetch({ page: fetchProps.page, limit: fetchProps.limit }));
    setFetchProps({...fetchProps,page:fetchProps.page+1})
  };

  const onFeatureToggle = (value, state) => {
    productDispatch(productsApi.toggleFeature(value));
  };

  const onProductDelete = (clickEvent) => {
    const productId = clickEvent.currentTarget.dataset.id;

    productDispatch(productsApi.remove(productId));
  };
  return (
    <>
      <TitledPane header={t("admin.product.list.title")}>
        <Table
          onLoadMore={!fetchingDisabled&&fetchProducts}
          isEmpty={products?.length === 0}
          headers={["product", "price", "category", "featured", "actions"]}
        >
          {products||status === RequestStatus.SUCCEED
            ? products?.map((product, productIndex) => (
                <TableRow
                  key={product.id}
                  rowData={[
                    <ImageText
                      image={`${process.env.REACT_APP_BACKEND}/${product.image_url}`}
                      text={product.name}
                    />,
                    `${product.price}`,
                    `${product.category?.name}`,
                    <Switch
                      name={product.id}
                      isOn={product.is_featured}
                      onChange={onFeatureToggle}
                    />,
                    <IconButton
                      data-id={product.id}
                      Icon={LuTrash2}
                      onClick={onProductDelete}
                    />,
                  ]}
                />
              ))
            : Array.from({ length: 2 }).map((value, rowIndex) => (
                <tr key={rowIndex}>
                  {Array.from({ length: 5 }).map((value, colIndex) => (
                    <td key={colIndex}>
                      <Skeleton type="square" />
                    </td>
                  ))}
                </tr>
              ))}
        </Table>
      </TitledPane>
      {removeStatus === RequestStatus.SUCCEED && (
        <Toast
          title={t("common.success.toast_title")}
          desc={removeMessage}
          type={ToastTypes.INFO}
        />
      )}
      {removeStatus === RequestStatus.FAILED && (
        <Toast
          title={t("common.errors.toast_title")}
          desc={removeError}
          type={ToastTypes.ERROR}
        />
      )}
    </>
  );
};
