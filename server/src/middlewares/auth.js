import authService from "../services/auth.js";
import userService from "../services/user.js";
import Role from "../utils/enums/Roles.js";
import { resMsg } from "../utils/formatter.js";

export const protectRoute = async (req, res, next) => {
  const accessToken = req.cookies.access_token;

  if (!accessToken)
    res
      .location("/signin")
      .status(403)
      .json(
        resMsg({
          error: req.t("unauthorized.missing_token"),
          isSystemError: false,
        })
      );

  try {
    const decodeToken = authService.verify(
      accessToken,
      process.env.ACCESS_TOKEN_SECRET_KEY
    );
    console.log(decodeToken);

    const user = await userService.User.findById(decodeToken.user_id).select(
      "-password"
    );
    if (!user)
      res
        .status(403)
        .json(
          resMsg({ error: req.t("auth.login_required"), isSystemError: false })
        );
    req.user = user;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json(
        resMsg({
          error: req.t("unauthorized.expired_token"),
          isSystemError: false,
        })
      );
    }

    throw error;
  }
};

export const adminRoute = (req, res, next) => {
  if (req.user && [Role.ADMIN,Role.SUPER_ADMIN].includes(req.user.role)) next();
  else
    return res.status(403).json(
      resMsg({
        error: req.t("unauthorized.admin_only"),
        isSystemError: false,
      })
    );
};
