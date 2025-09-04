import { useTranslation } from "react-i18next";
import { TitledPane } from "../../components/TitledPane";
import { Table } from "../../components/Table";
import { useDispatch, useSelector } from "react-redux";
import { RequestStatus } from "../../utils/requestEnum";
import { TableRow } from "../../components/Table/Table";
import { useEffect, useState } from "react";
import categoriesApi from "../../client/category";
import { Skeleton } from "../../components/Skeleton";
import Toast, { ToastTypes } from "../../components/Toast/Toast";
import { ImageText } from "../../components/ImageText/ImageText";
import { clearCategoriesData } from "../../reducers/categoriesReducer";
import { LuTrash2 } from "react-icons/lu";
import IconButton from "../../components/IconButton";

const CategoriesList = () => {
  const [fetchProps, setFetchProps] = useState({ page: 0, limit: 2 });

  const {
    data: categories,
    fetchingDisabled,
    status,
    error,
  } = useSelector((state) => state.categories.fetch);
  const {
    status: removeStatus,
    message: removeMessage,
    error: removeError,
  } = useSelector((state) => state.categories.remove);
  const categoryDispatch = useDispatch();
  const { t } = useTranslation();
  const fetchCategories = () => {
    categoryDispatch(
      categoriesApi.fetch({
        page: fetchProps.page,
        limit: fetchProps.limit,
      })
    );
    setFetchProps({ ...fetchProps, page: fetchProps.page + 1 });
  };
  const onCategoryDelete = (clickEvent) => {
    categoryDispatch(categoriesApi.remove(clickEvent.currentTarget.dataset.id));
  };
  useEffect(() => {}, [categories]);
  useEffect(() => {
    categoryDispatch(clearCategoriesData());
    fetchCategories();
  }, []);
  return (
    <>
      <TitledPane header={t("admin.category.list.title")}>
        <Table
          isEmpty={categories?.length === 0}
          headers={["category", "creation date", "actions"]}
          onLoadMore={!fetchingDisabled && fetchCategories}
        >
          {categories?.length || status !== RequestStatus.SUCCEED
            ? categories?.map((category) => (
                <TableRow
                  key={category.id}
                  rowData={[
                    <ImageText
                      image={`${process.env.REACT_APP_BACKEND}/${category.image_url}`}
                      text={category.name}
                    />,
                    <>{new Date(category.created_at).toLocaleString()}</>,
                    <IconButton
                      data-id={category.id}
                      Icon={LuTrash2}
                      onClick={onCategoryDelete}
                    />,
                  ]}
                />
              ))
            : Array.from({ length: 2 }).map((value, rowIndex) => (
                <tr key={rowIndex}>
                  {Array.from({ length: 2 }).map((value, colIndex) => (
                    <td key={colIndex}>
                      <Skeleton type="square" />
                    </td>
                  ))}
                </tr>
              ))}
        </Table>
      </TitledPane>
      {status === RequestStatus.FAILED && (
        <Toast
          title={t("common.errors.toast_title")}
          desc={error}
          type={ToastTypes.ERROR}
        />
      )}
      {removeStatus === RequestStatus.FAILED && (
        <Toast
          title={t("common.errors.toast_title")}
          desc={removeError}
          type={ToastTypes.ERROR}
        />
      )}
      {removeStatus === RequestStatus.SUCCEED && (
        <Toast
          title={t("common.success.toast_title")}
          desc={removeMessage}
          type={ToastTypes.INFO}
        />
      )}
    </>
  );
};

export default CategoriesList;
