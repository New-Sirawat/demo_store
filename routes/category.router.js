import categoryController from "../controller/category.controller.js";

const categoryRouter = (router) => {
  router.get("/categories", categoryController.getCategories);
};

export default categoryRouter;
