import jwt from "jsonwebtoken";
import RedisDB from "../data/dbs/redisDB.js";

const signup = async (user_id) => {

  const tokens = authService.generateAccessTokens(user_id);
  const [
    { accessToken, accessTokenExpiresIn },
    { refreshToken, refreshTokenExpiresIn },
  ] = tokens;

  const isStored =
    (
      await RedisDB.store(
        `refresh_token:${user_id}`,
        refreshToken,
        "expires_in",
        refreshTokenExpiresIn
      )
    ).toLowerCase() === "ok";

  return isStored ? tokens : [{},{}];
};

const login = async (user,password) => {

  if (user && (await user.comparePassword(password))) {
    const tokens = authService.generateAccessTokens(user._id);
    const [
      { accessToken, accessTokenExpiresIn },
      { refreshToken, refreshTokenExpiresIn },
    ] = tokens;
    const isStored =
      (
        await RedisDB.store(
          `refresh_token:${user._id}`,
          refreshToken,
          "expires_in",
          refreshTokenExpiresIn
        )
      ).toLowerCase() === "ok";
    return isStored ? tokens : [{},{}];
  }
};
const logout = async (refreshToken, secretKey) => {
  const decodedToken = verify(refreshToken, secretKey);
  return RedisDB.client.del(`refresh_token:${decodedToken.user_id}`);
};

const isTokenValid = async (refreshToken, secretKey) => {
  const decodedToken = verify(refreshToken, secretKey);
  const storedToken = RedisDB.load(`refresh_token:${decodedToken.user_id}`);
  return storedToken != refreshToken;
};

const refresh = async (refreshToken, secretKey) => {
  const decodedToken = verify(refreshToken, secretKey);
  
  const tokens = generateAccessTokens(decodedToken.user_id, true);
  
  // const { accessToken, accessTokenExpiresIn } = tokens;

  // const isStored =
  //   (
  //     await RedisDB.store(
  //       `refresh_token:${decodedToken.user_id}`,
  //       accessToken,
  //       "expiresIn",
  //       accessTokenExpiresIn
  //     )
  //   ).toLowerCase() == "ok";
  return tokens;
};

const generateAccessTokens = function (
  userID,
  isRefresh = false,
  accessTokenExpiresInMins = 15,
  refreshTokenExpiresInDays = 60
) {
  const singleMin = 60 * 1000;
  const singleDay = 24 * 60 * singleMin;
  const accessToken = jwt.sign(
    { user_id: userID },
    process.env.ACCESS_TOKEN_SECRET_KEY,
    { expiresIn: `${accessTokenExpiresInMins}m` }
  );
  if (!isRefresh) {
    const refreshToken = jwt.sign(
      { user_id: userID },
      process.env.ACCESS_TOKEN_SECRET_KEY,
      { expiresIn: `${refreshTokenExpiresInDays}d` }
    );
    return [
      {
        accessToken,
        newAccessTokenExpiresIn: accessTokenExpiresInMins * singleMin,
      },
      {
        refreshToken,
        newAccessTokenExpiresIn: refreshTokenExpiresInDays * singleDay,
      },
    ];
  }
  return {
    accessToken,
    newAccessTokenExpiresIn: accessTokenExpiresInMins * singleMin,
  };
};

const verify = (token, secretKey) => {
  return jwt.verify(token, secretKey);
};

const authService = {
  signup,
  login,
  logout,
  refresh,
  generateAccessTokens,
  verify,
  isTokenValid,
};
export default authService;
