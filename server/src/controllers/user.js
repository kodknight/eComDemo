import userService from "../services/user.js";
import { resMsg } from "../utils/formatter.js";
import Role from "../utils/enums/Roles.js";

export const fetch = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;

  const users = await userService.fetch(page, limit);
  res.json(resMsg({ success: true, data: users }));
};

export const getRoles = async (req, res) => {
  res
    .status(200)
    .send(
      resMsg({
        success: true,
        data: Object.values(Role).filter(
          (val, index) => val !== Role.SUPER_ADMIN
        ),
      })
    );
};

export const changeUserPassword = async (req, res) => {
  const { user_id: userId, password: newPassword } = req.body;
  const isPasswordUpdated = await userService.changePassword(userId, newPassword);
  if (isPasswordUpdated)
  res.json(
    resMsg({
      success: true,
      message: req.t("success.update", {
        resource: "password",
      }),
    })
  );
  else
    res.json(
    resMsg({
      success: false,
      error: req.t("errors.update", {
        resource: "password",
      }),
    })
  
  );
};

export const changeUserRole = async (req, res) => {
  
  const { user_id:userId,role: newRole } = req.body;
  const isRoleUpdated = await userService.changeRole(userId, newRole);
  if (isRoleUpdated)
  res.json(
    resMsg({
      success: true,
      message: req.t("success.update", {
        resource: "role",
      }),
    })
  );
  else
    res.json(
    resMsg({
      success: false,
      error: req.t("errors.update", {
        resource: "role",
      }),
    })
  );
};
