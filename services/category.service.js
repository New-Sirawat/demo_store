import Category from "../models/category.js";

const categoryService = {
  getAllCategories: async () => {
    try {
      const categories = await Category.find().sort({ name: 1 });
      return categories;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }
  },
};

export default categoryService;
