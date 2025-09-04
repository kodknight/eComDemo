import { Form } from "../../components/Form";
import { useTranslation } from "react-i18next";
import { LuUser } from "react-icons/lu";
import { LuMail } from "react-icons/lu";
import { LuLock } from "react-icons/lu";
import { LuArrowRight } from "react-icons/lu";
import { LuUserPlus } from "react-icons/lu";

import Input from "../../components/Input";
import "./signup.scss";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import auth from "../../client/auth";
import { useDispatch, useSelector } from "react-redux";
import Toast from "../../components/Toast";
import { TitledPane } from "../../components/TitledPane";

function SignUp() {
  const { t } = useTranslation();
  const [userInfo, setUserInfo] = useState({});
  const { user, isLoading, error } = useSelector((state) => state.auth);
  const authDispatch = useDispatch();
  const navigateTo = useNavigate();
  const onSubmit = (submitEvent) => {
    submitEvent.preventDefault();
    if (userInfo.password == userInfo.confirmPassword) {
      authDispatch(auth.signUp(userInfo));
    }
  };

  useEffect(() => {
    if (user) navigateTo("/");
  }, [user]);
  return (
    <TitledPane className="signup" header={t("auth.signup.title")}>
      <Form
        submitText={t("auth.signup.button")}
        submitIcon={LuUserPlus}
        isLoading={isLoading}
        onSubmit={onSubmit}
      >
        <Input
          Icon={LuUser}
          name="full-name"
          label={t("auth.signup.fullname.label")}
          required
          id="full-name"
          type="text"
          placeholder="full name"
          onChange={(changeEvent) => {
            setUserInfo({
              ...userInfo,
              fullName: changeEvent.currentTarget.value,
            });
          }}
        >
          <input />
        </Input>
        <Input
          Icon={LuMail}
          name="email"
          label={t("auth.signup.email.label")}
          required
          id="email"
          type="email"
          placeholder="email"
          onChange={(changeEvent) => {
            setUserInfo({
              ...userInfo,
              email: changeEvent.currentTarget.value,
            });
          }}
        >
          <input />
        </Input>
        <Input
          Icon={LuLock}
          name="password"
          label={t("auth.signup.password.label")}
          required
          id="password"
          type="password"
          placeholder="password"
          onChange={(changeEvent) => {
            setUserInfo({
              ...userInfo,
              password: changeEvent.currentTarget.value,
            });
          }}
        >
          <input />
        </Input>
        <Input
          Icon={LuLock}
          name="confirm-password"
          label={t("auth.signup.password_confirmation.label")}
          match={() => userInfo.password != userInfo.confirmPassword}
          required
          id="confirm-password"
          type="password"
          placeholder="password"
          onChange={(changeEvent) => {
            setUserInfo({
              ...userInfo,
              confirmPassword: changeEvent.currentTarget.value,
            });
          }}
        >
          <input />
        </Input>
        {error && <Toast desc={error} type="error" />}
      </Form>

      <footer>
        <span>{t("auth.signup.footer.label")}</span>
        <Link to="/signin">
          &nbsp;{t("auth.signup.footer.link")}
          <LuArrowRight />
        </Link>
      </footer>
    </TitledPane>
  );
}

export default SignUp;
