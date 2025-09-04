import { useTranslation } from "react-i18next";
import { TitledPane } from "../../components/TitledPane";
import { LuPackagePlus, LuFileImage, LuImageUp } from "react-icons/lu";
import Input from "../../components/Input";
import { LuLayoutGrid } from "react-icons/lu";
import { Form } from "../../components/Form";
import { RequestStatus } from "../../utils/requestEnum";
import FileUpload from "../../components/FileUpload";
import { useDispatch, useSelector } from "react-redux";
import categoriesApi from "../../client/category";
import { useActionState } from "react";
import Toast from "../../components/Toast";
import { ToastTypes } from "../../components/Toast";

const CategoriesCreator = () => {
  const { t } = useTranslation();
  const {
    data: category,
    status,
    message,
    error,
  } = useSelector((state) => state.categories.add); // Access state
  const onCategorySubmit = async (previousState, formData) => {
    categoriesDispatch(categoriesApi.add({ formData }));
    // console.log(formData.toArray());

    return Object.fromEntries(formData);
  };
  const [payload, formAction, isPending] = useActionState(onCategorySubmit, {});
  // let navigate = useNavigate();
  const categoriesDispatch = useDispatch();
  return (
    <>
      <TitledPane header={t("admin.category.create.title")}>
        <Form
          submitText={t("admin.category.create.submit")}
          submitIcon={LuPackagePlus}
          isLoading={status === RequestStatus.LOADING}
          action={formAction}
        >
          <Input
            Icon={LuLayoutGrid}
            name="name"
            label={t("admin.category.create.name")}
            required
            id="name"
            placeholder={t("admin.category.create.name")}
            // onChange={(value) => {
            //   setName(value);
            // }}
          >
            <input />
          </Input>
          <Input
            required
            Icon={payload?.image ? LuFileImage : LuImageUp}
            name="image"
            label={t("admin.category.create.image")}
            id="image"
            value={t("admin.category.create.image")}
            accept="image/*"
          >
            <FileUpload />
          </Input>
          {/* {error && <Toast desc={error} type="error" />} */}
        </Form>
      </TitledPane>
      {status === RequestStatus.SUCCEED && (
        <Toast
          title={t("common.success.toast_title")}
          desc={message}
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

export default CategoriesCreator;
