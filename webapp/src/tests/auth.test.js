import auth from "../../src/client/auth";

describe("Auth functions",  () => {
  test("sign in", async () => {
    const res =await auth.signIn({
      email: "admin@gmail.com",
      password: "123456",
    });
    console.log(res);
    
    expect(res).not.toBeNull();
  });
});
