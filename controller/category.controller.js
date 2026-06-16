import categoryService from "../services/category.service.js";

const categoryController = {
  getCategories: async (req, res) => {
    try {
      const categories = await categoryService.getAllCategories();
      res.status(200).json(categories);
    } catch (error) {
      console.error("Error in getCategories:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
};

export default categoryController;
