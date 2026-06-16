import reviewService from "../services/review.service.js";

const reviewController = {
  /**
   * POST /api/products/:id/reviews
   */
  createReview: async (req, res) => {
    try {
      const { id } = req.params;
      const review = await reviewService.createReview(id, req.body);
      res.status(201).json({
        message: "Review submitted successfully",
        review,
      });
    } catch (error) {
      if (error.status) {
        return res.status(error.status).json({ message: error.message });
      }
      console.error("Error in createReview:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },

  /**
   * GET /api/products/:id/reviews
   */
  getReviews: async (req, res) => {
    try {
      const { id } = req.params;
      const reviews = await reviewService.getReviewsByProduct(id);
      res.status(200).json(reviews);
    } catch (error) {
      console.error("Error in getReviews:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
};

export default reviewController;
