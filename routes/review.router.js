import reviewController from "../controller/review.controller.js";

const reviewRouter = (router) => {
  router.post("/api/products/:id/reviews", reviewController.createReview);
  router.get("/api/products/:id/reviews", reviewController.getReviews);
};

export default reviewRouter;
