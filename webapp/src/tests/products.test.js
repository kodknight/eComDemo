import products from "../../src/client/products";

describe("Products functions",  () => {
  test("recommendations", async () => {
    const res =await products.getRecommendations();
    
    expect(res).not.toBeNull();
  });
});
