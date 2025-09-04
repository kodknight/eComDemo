import User from "../models/User.js";
import Roles from "../utils/enums/Roles.js";

const findBy = async (property) => {
  return await User.findOne(property);
};

const fetch = async (skip = 1, limit = 10) => {
  return await User.find({ role: { $ne: Roles.SUPER_ADMIN } })
    .skip((skip - 1) * limit)
    .limit(limit);
};

const create = async (name, email, password, role) => {
  return await User.create({ name, email, password, role });
};

const update = async (property) => {
  return await User.findOne({ property });
};

const remove = async (property) => {
  return await User.findOne({ property });
};

const comparePassword = async (password) => {
  return await User.comparePassword(password);
};

const changePassword = async (userId, newPassword) => {
  let isRoleUpdated = false;

  const user = await User.findById(userId);
  
  if (user) {
    user.password=newPassword;
    await user.save();
    isRoleUpdated=true;
  }
  return isRoleUpdated
};

const changeRole = async (userId, newRole) => {
  let isRoleUpdated = false;
  try {
    isRoleUpdated =
      (
        await User.updateOne(
          { _id: userId },
          { $set: { role: newRole } },
          { runValidators: true }
        )
      ).modifiedCount > 0;
    return isRoleUpdated;
  } catch (error) {
    return isRoleUpdated;
  }
};

const userService = {
  create,
  fetch,
  update,
  remove,
  findBy,
  comparePassword,
  changePassword,
  changeRole,

  User,
};
export default userService;
