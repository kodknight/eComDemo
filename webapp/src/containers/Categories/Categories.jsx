import { useEffect } from "react";
import SquareCard from "../../components/SquareCard";
import "./categories.scss";
import { useTranslation } from "react-i18next";
import { TitledPane } from "../../components/TitledPane";
import { useDispatch, useSelector } from "react-redux";
import categoriesApi from "../../client/category";
import { LuLayoutGrid } from "react-icons/lu";
import { NotFound } from "../../components/NotFound";
import { RequestStatus } from "../../utils/requestEnum";

function Categories() {
  const categoriesDispatch = useDispatch();
  const { data:categories, status, error } = useSelector(
    (state) => state.categories.fetch
  );
  const { t } = useTranslation();
  useEffect(() => {
    if(!categories)
    categoriesDispatch(categoriesApi.fetch({page:0,limit:6}));
  }, []);


  return (
    
    <TitledPane
      className="categories"
      header={t("common.categories.title")}
      desc={t("common.categories.hook")}
    >
      {status!==RequestStatus.LOADING ? (
        categories?.length ? (
          <div className="cards">
            {categories.map((category) => (
              <SquareCard
                key={category.id}
                category={{
                  image: `${process.env.REACT_APP_BACKEND}/${category.image_url}`,
                  alt: "",
                  name: category.name,
                  url: `/category/${category.name}`,
                }}
                hook={`explore ${category.name}`}
              ></SquareCard>
            ))}
          </div>
        ) : (
          <NotFound
            title={t("common.empty_list.title")}
            desc={t("common.empty_list.desc", { item: "featured" })}
          >
            <LuLayoutGrid />
          </NotFound>
        )
      ) : (
        <div className="cards">
          {Array.from({ length: 4 }).map((value,index) => (
            <SquareCard key={index} isLoading={true} />
          ))}
        </div>
      )}
    </TitledPane>
  );
}

export default Categories;
