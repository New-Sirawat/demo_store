import Product from "../models/product.js";
import Category from "../models/category.js";

const productService = {
  /**
   * Get all products with optional filters.
   * @param {Object} filters
   * @param {string} [filters.categorySlug] - filter by category slug
   * @param {boolean} [filters.isFeatured] - filter featured products only
   */
  getAllProducts: async (filters = {}) => {
    try {
      const query = {};

      // Filter by category slug
      if (filters.categorySlug) {
        const category = await Category.findOne({ slug: filters.categorySlug });
        if (!category) return [];
        query.category = category._id;
      }

      // Filter by isFeatured
      if (filters.isFeatured !== undefined) {
        query.isFeatured = filters.isFeatured;
      }

      const products = await Product.find(query)
        .populate("category", "name slug")
        .populate("seller", "name email role")
        .sort({ createdAt: -1 });

      return products;
    } catch (error) {
      console.error("Error fetching products:", error);
      throw error;
    }
  },

  getProductById: async (id) => {
    try {
      const product = await Product.findById(id)
        .populate("category", "name slug")
        .populate("seller", "name email role");
      return product;
    } catch (error) {
      console.error("Error fetching product by ID:", error);
      throw error;
    }
  },
};

export default productService;
