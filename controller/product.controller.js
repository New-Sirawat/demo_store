import productService from "../services/product.service.js";

const productController = {
  /**
   * GET /products
   * Query params:
   *   - category (slug string) — filter by category
   *   - featured (string "true") — filter featured only
   */
  getProducts: async (req, res) => {
    try {
      const filters = {};

      if (req.query.category) {
        filters.categorySlug = req.query.category;
      }
      if (req.query.featured === "true") {
        filters.isFeatured = true;
      }

      const products = await productService.getAllProducts(filters);
      res.status(200).json(products);
    } catch (error) {
      console.error("Error in getProducts:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },

  /**
   * GET /products/:id
   */
  getProductById: async (req, res) => {
    try {
      const { id } = req.params;
      const product = await productService.getProductById(id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.status(200).json(product);
    } catch (error) {
      console.error("Error in getProductById:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
};

export default productController;
