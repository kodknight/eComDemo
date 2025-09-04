/**
 * @param {import('express').Response}  res
 */
export const setCookies = (res, cookies) => {
  try {
    Object.keys(cookies).map((cookie) =>
      res.cookie(cookie, cookies[cookie].token, {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
        samesite: "strict",
        maxAge: cookies[cookie].maxAge,
      })
    );
    return true
  } catch (error) {
    console.log(error);
    
    return false
  }
};
