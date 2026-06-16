import reviewController from "../controller/review.controller.js";

const reviewRouter = (router) => {
  router.post("/products/:id/reviews", reviewController.createReview);
  router.get("/products/:id/reviews", reviewController.getReviews);
};

export default reviewRouter;
