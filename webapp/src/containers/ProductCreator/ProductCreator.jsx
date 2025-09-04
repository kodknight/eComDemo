import Input from "../../components/Input";
import { Form } from "../../components/Form";
import { useTranslation } from "react-i18next";
import { TitledPane } from "../../components/TitledPane";
import { Select } from "../../components/Select";

import { useDispatch, useSelector } from "react-redux";
import { LuPackagePlus, LuText, LuDollarSign } from "react-icons/lu";
import React, { useActionState, useEffect } from "react";
import "./productCreator.scss";
import { LuPackage, LuImageUp } from "react-icons/lu";
import FileUpload from "../../components/FileUpload";
import { LuFileImage } from "react-icons/lu";
import categoriesApi from "../../client/category";
import productsApi from "../../client/products";
import { RequestStatus } from "../../utils/requestEnum";
import Toast from "../../components/Toast";
import { ToastTypes } from "../../components/Toast/Toast";

const ProductCreator = () => {
  const { t } = useTranslation();
  const productDispatch = useDispatch();
  const {
    data: product,
    status,
    message,
    error,
  } = useSelector((state) => state.products.add); // Access state

  // let navigate = useNavigate();
  const categoriesDispatch = useDispatch();
  const {
    data: categories,
    status: categoriesStatus,
    error: categoriesError,
  } = useSelector((state) => state.categories.fetch);

  const onProductSubmit = async (previousState, formData) => {
    productDispatch(productsApi.add({ ...Object.fromEntries(formData) }));
    return Object.fromEntries(formData);
  };
  const [payload, formAction, isPending] = useActionState(onProductSubmit, {});

  useEffect(() => {
    console.log(categories);
    
    if (!categories)
      categoriesDispatch(categoriesApi.fetch({ page: 1, limit: 0 }));
  }, []);

  const TextArea = React.memo((props) => {
    return <textarea {...props} />;
  });
  return (
    <>
      <TitledPane
        className="product-form"
        header={t("admin.product.create.title")}
      >
        <Form
          submitText={t("admin.product.create.submit")}
          submitIcon={LuPackagePlus}
          isLoading={status === RequestStatus.LOADING}
          action={formAction}
        >
          <Input
            Icon={LuPackage}
            name="name"
            label={t("admin.product.create.name")}
            required
            id="name"
            placeholder={t("admin.product.create.name")}
            // onChange={(value) => {
            //   setName(value);
            // }}
          >
            <input />
          </Input>
          <Input
            id="description"
            name="description"
            placeholder={t("admin.product.create.description")}
            Icon={LuText}
            required
            label={t("admin.product.create.description")}
            // onChange={(value) => {
            //   setDescription(value);
            // }}
            minLength="50"
            maxLength="300"
          >
            <TextArea />
          </Input>

          <Input
            Icon={LuDollarSign}
            name="price"
            label={t("admin.product.create.price")}
            required
            id="price"
            type="number"
            placeholder={t("admin.product.create.price")}
            min={0.1}
            // onChange={(value) => {
            //   setPrice(value);
            // }}
          >
            <input />
          </Input>
          <Input
            id="category"
            name="category"
            required
            label={t("admin.product.create.category")}
            // onChange={(value) => {
            //   setPayload({ ...payload, category: value });
            // }}
          >
            <Select
              isLoading={categoriesStatus === RequestStatus.LOADING}
              required
              defaultValue={categories && categories[0]}
              groups={
                categories && [
                  {
                    items: categories?.map((category) => ({
                      name: category.name,
                      value: category.id,
                    })),
                  },
                ]
              }
              // onChange={(value) => {
              //   setCategory(value);
              // }}
            ></Select>
          </Input>
          <Input
            required
            Icon={payload.image ? LuFileImage : LuImageUp}
            name="image"
            label={t("admin.product.create.image")}
            id="image"
            value={t("common.upload.image")}
            accept="image/*"
          >
            <FileUpload
            // onChange={(fileMetadata) => {
            //   setImage(fileMetadata);
            // }}
            />
          </Input>
          {error && <Toast desc={error} type="error" />}
        </Form>
      </TitledPane>
      {status === RequestStatus.SUCCEED && (
        <Toast
          title={t("common.success.toast_title")}
          desc={"successfully added!"}
          type={ToastTypes.INFO}
        />
      )}
      {status === RequestStatus.FAILED && (
        <Toast
          title={t("common.errors.toast_title")}
          desc={error}
          type={ToastTypes.ERROR}
        />
      )}
    </>
  );
};
export default ProductCreator;
