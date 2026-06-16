import productController from "../controller/product.controller.js";

const productRouter = (router) => {
  router.get("/products", productController.getProducts);
  router.get("/products/:id", productController.getProductById);
};

export default productRouter;
