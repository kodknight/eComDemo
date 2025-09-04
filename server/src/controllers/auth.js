import { resMsg } from "../utils/formatter.js";
import { setCookies } from "../utils/index.js";
import userService from "../services/user.js";
import authService from "../services/auth.js";

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (await userService.findBy({ email }))
      return res
        .status(400)
        .json(
          resMsg({ success: false, message: req.t("warnings.user_exist") })
        );
    const user = await userService.create(name, email, password);

    const [
      { accessToken, accessTokenExpiresIn },
      { refreshToken, refreshTokenExpiresIn },
    ] = await authService.signup(user._id);
    if (accessToken && refreshToken) {
      setCookies(res, {
        access_token: { token: accessToken, maxAge: accessTokenExpiresIn },
        refresh_token: { token: refreshToken, maxAge: refreshTokenExpiresIn },
      });
      res.status(201).json(
        resMsg({
          success: true,
          data: {
            user: {
              id: user._id,
              name: user.name,
              email: user.email,
              role: user.role,
            },
          },
          message: req.t("success.created", { resource: "User" }),
        })
      );
    } else throw error(eq.t("error.unexpected_error"));
  } catch (error) {
    res
      .status(500)
      .json(
        resMsg({ success: false, error: error.message, isSystemError: false })
      );
  }
};
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userService.findBy({ email });
    const [
      { accessToken, accessTokenExpiresIn },
      { refreshToken, refreshTokenExpiresIn },
    ] = await authService.login(user, password);
    if (accessToken && refreshToken) {
      setCookies(res, {
        access_token: { token: accessToken, maxAge: accessTokenExpiresIn },
        refresh_token: { token: refreshToken, maxAge: refreshTokenExpiresIn },
      });

      res.status(201).json(
        resMsg({
          success: true,
          data: user,
          message: req.t("auth.login_success"),
        })
      );
    } else
      res.status(200).json(
        resMsg({
          success: false,
          message: req.t("auth.login_failed"),
        })
      );
  } catch (error) {
    console.log(error);

    res
      .status(500)
      .json(
        resMsg({ success: false, error: error.message, isSystemError: false })
      );
  }
};
export const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies.refresh_token;
    if (refreshToken) {
      await authService.logout(
        refreshToken,
        process.env.ACCESS_TOKEN_SECRET_KEY
      );
    }
    res.clearCookie("access_token");
    res.clearCookie("refresh_token");
    res.json(resMsg({ success: true, message: req.t("auth.logout_success") }));
  } catch (error) {
    res.json(resMsg({ success: false, error: error.message }));
  }
};
export const refreshToken = async (req, res) => {
  try {
    const refreshToken = req.cookies.refresh_token;

    if (!refreshToken)
      res.status(403).json(resMsg({ message: req.t("auth.missing_token") }));
    else {

      if (
        !authService.isTokenValid(
          refreshToken,
          process.env.ACCESS_TOKEN_SECRET_KEY
        )
      )
        res.status(403).json(resMsg({ message: req.t("auth.invalid_token") }));
      else {

        const { accessToken, accessTokenExpiresIn } = await authService.refresh(
          refreshToken,
          process.env.ACCESS_TOKEN_SECRET_KEY
        );

        if (accessToken) {
          setCookies(res, {
            access_token: {
              token: accessToken,
              maxAge: accessTokenExpiresIn,
            },
          });
          res
            .status(201)
            .json(
              resMsg({ success: true, message: req.t("auth.refresh_success") })
            );
        } else throw error(eq.t("error.unexpected_error"));
      }
    }
  } catch (error) {
    console.log(console.error.message);
    res.status(500).json(resMsg({ error: error.message }));
  }
};

export const getProfile = (req, res) => {
  res.json(resMsg({ success: true, data: req.user }));
};

