import { useTranslation } from "react-i18next";
import { LuLogIn } from "react-icons/lu";
import { LuLogOut } from "react-icons/lu";
import { LuUserPlus,LuUser,LuLayoutGrid,LuBoxes,LuShield } from "react-icons/lu";
import { LuMenu } from "react-icons/lu";
import { LuChartArea } from "react-icons/lu";
import { LuShoppingCart } from "react-icons/lu";
import { LuHouse } from "react-icons/lu";

import "./nav.scss";
import Button from "../../components/Button";
import { useEffect, useState } from "react";
import useMediaQuery from "../../hooks/mediaQuery";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Skeleton } from "../../components/Skeleton";
import { HoverCard } from "../../components/HoverCard";
import carts from "../../client/carts";

function Nav() {
  const { user, isLoading, error } = useSelector((state) => state.auth); // Access state
  const { data: countItems, status } = useSelector(
    (state) => state.cart.countItems
  ); // Access state
  const cartDispatch = useDispatch();

  const { t } = useTranslation();
  const [isMenuVisible, setMenuVisible] = useState(false);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const onMenuToggle = (clickEvent) => {
    setMenuVisible(!isMenuVisible);
  };
  useEffect(() => {
    if (!countItems) cartDispatch(carts.countItems());
  }, []);

  return (
    <nav>
      <div>
        <Link to="/">E-commerce</Link>
        <Button
          className="toggle-menu"
          Icon={LuMenu}
          onClick={onMenuToggle}
        ></Button>
      </div>
      {((isMobile && isMenuVisible) || !isMobile) && (
        <ul className="menu">
          {!isLoading ? (
            <>
              <li>
                <Link to="/">
                  <span>
                    <LuHouse />
                    {t("nav.home")}
                  </span>
                </Link>
              </li>

              <li>
                <Link to="/cart">
                  <span
                    className={
                      user && (isMobile ? "badge-after" : "badge-before")
                    }
                    data-before={countItems}
                  >
                    <LuShoppingCart />
                    {t("nav.cart")}
                  </span>
                </Link>
              </li>

              {user && ["admin", "s_admin"].includes(user.role) && (
                <li>
                  {!isMobile ? (
                    <HoverCard 
                      trigger={
                        <Link to="/admin/dashboard">
                          {!isMobile ? (
                            <Button
                              text={t("nav.dashboard")}
                              Icon={LuChartArea}
                            ></Button>
                          ) : (
                            <>
                              <LuChartArea />
                              <span>{t("nav.dashboard")}</span>
                            </>
                          )}
                        </Link>
                      }
                    >
                      <ul>
                        <li>
                          <Link to="/admin/dashboard">
                            {t("admin.nav.dashboard")}
                          </Link>
                        </li>
                        <li>
                          <Link to="/admin/users">{t("admin.nav.users")}</Link>
                        </li>
                        <li>
                          <Link to="/admin/products">
                            {t("admin.nav.products")}
                          </Link>
                        </li>
                        <li>
                          <Link to="/admin/categories">
                            {t("admin.nav.categories")}
                          </Link>
                        </li>
                      </ul>
                    </HoverCard>
                  ) : (
                    <><Link to="/admin/">
                          <>
                            <LuShield />
                            <span>{t("admin.nav.admin")}</span>
                          </>
                        </Link>
                    <ul className="submenu">
                      <li>
                        <Link to="/admin/dashboard">
                          <>
                            <LuChartArea />
                            <span>{t("admin.nav.dashboard")}</span>
                          </>
                        </Link>
                      </li>
                      <li>
                        <Link to="/admin/users">
                          <>
                            <LuUser />
                            <span>{t("admin.nav.users")}</span>
                          </>
                        </Link>
                      </li>
                      <li>
                        <Link to="/admin/dashboard">
                          <>
                            <LuBoxes />
                            <span>{t("admin.nav.products")}</span>
                          </>
                        </Link>
                      </li>
                      <li>
                        <Link to="/admin/categories">
                          <>
                            <LuLayoutGrid />
                            <span>{t("admin.nav.categories")}</span>
                          </>
                        </Link>
                      </li>
                    </ul></>
                  )}
                </li>
              )}
              {!user && (
                <li>
                  <Link to="/signup">
                    {!isMobile ? (
                      <Button text={t("nav.signup")} Icon={LuUserPlus} />
                    ) : (
                      <>
                        <LuUserPlus />
                        <span>{t("nav.signup")}</span>
                      </>
                    )}
                  </Link>
                </li>
              )}
              {!user && (
                <li>
                  <Link to="/signin">
                    {!isMobile ? (
                      <Button text={t("nav.signin")} Icon={LuLogIn} />
                    ) : (
                      <>
                        <LuLogIn />
                        <span>{t("nav.signin")}</span>
                      </>
                    )}
                  </Link>
                </li>
              )}
              {user && (
                <li>
                  <Link to="/signout">
                    {!isMobile ? (
                      <Button text={t("nav.signout")} Icon={LuLogOut} />
                    ) : (
                      <>
                        <LuLogOut />
                        <span>{t("nav.signout")}</span>
                      </>
                    )}
                  </Link>
                </li>
              )}
            </>
          ) : (
            <>
              <Skeleton type="rounded" size="1em" />
              &nbsp;
              <Skeleton width="3em" />
              &nbsp;&nbsp;
              <Skeleton type="rounded" size="1em" />
              &nbsp;
              <Skeleton width="3em" />
              &nbsp;&nbsp;
              <Skeleton height="2em" />
            </>
          )}
        </ul>
      )}
    </nav>
  );
}

export default Nav;
