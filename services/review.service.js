import Review from "../models/review.js";
import Product from "../models/product.js";

const reviewService = {
  /**
   * Create a review for a product.
   * @param {string} productId
   * @param {Object} reviewData - { customerName, rating, comment }
   */
  createReview: async (productId, reviewData) => {
    const { customerName, rating, comment } = reviewData;

    if (!customerName || rating === undefined) {
      throw { status: 400, message: "customerName and rating are required" };
    }

    if (rating < 1 || rating > 5) {
      throw { status: 400, message: "Rating must be between 1 and 5" };
    }

    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      throw { status: 404, message: "Product not found" };
    }

    const review = new Review({
      product: productId,
      customerName,
      rating,
      comment,
    });

    return await review.save();
  },

  /**
   * Get all reviews for a product.
   */
  getReviewsByProduct: async (productId) => {
    const reviews = await Review.find({ product: productId }).sort({
      createdAt: -1,
    });
    return reviews;
  },
};

export default reviewService;
