import { useTranslation } from "react-i18next";
import { LuMail } from "react-icons/lu";
import { LuLock } from "react-icons/lu";
import { LuArrowRight } from "react-icons/lu";
import { LuLogIn } from "react-icons/lu";

import Input from "../../components/Input";
import "./signin.scss";
import Button from "../../components/Button";
import { Link, useNavigate } from "react-router-dom";
import auth from "../../client/auth";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Toast from "../../components/Toast";
import { TitledPane } from "../../components/TitledPane";
import { Form } from "../../components/Form";

function SignIn() {
  const { t } = useTranslation();
  const userDispatch = useDispatch();
  const { user, isLoading, error } = useSelector((state) => state.auth); // Access state
  let navigate = useNavigate();

  const [username, setUsername] = useState();
  const [password, setPassword] = useState();
  const onSignIn = async (submitEvent) => {
    submitEvent.preventDefault();

    userDispatch(auth.signIn({ email: username, password }));
  };
  useEffect(() => {
    if (user) navigate("/");
  }, [user]);
  return (
    <TitledPane className="signin" header={t("auth.signin.title")}>
      <Form
        submitText={t("auth.signin.button")}
        submitIcon={LuLogIn}
        isLoading={isLoading}
        onSubmit={onSignIn}
      >
          <Input
          Icon={LuMail}
            name="email"
            label={t("auth.signin.email.label")}
            required
            id="email"
            type="email"
            placeholder="email"
            onChange={(value) => {
              setUsername(value);
            }}
          >
            <input />
          </Input>
          <Input
          Icon={LuLock}
            name="password"
            label={t("auth.signin.password.label")}
            required
            id="password"
            type="password"
            placeholder="password"
            onChange={(value) => {
              setPassword(value);
            }}
          >
            <input />
          </Input>
          <Link to="/password-recovery">
            &nbsp;{t("auth.signin.password-forgotten")}
          </Link>
        {error && <Toast desc={error} type="error" />}

      </Form>
      <footer>
        <span>{t("auth.signin.footer.label")}</span>&nbsp;
        <Link to="/signup">
          {t("auth.signin.footer.link")}
          <LuArrowRight />
        </Link>
      </footer>
    </TitledPane>
  );
}

export default SignIn;
