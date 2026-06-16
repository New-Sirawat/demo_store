import orderService from "../services/order.service.js";

const orderController = {
  /**
   * POST /api/orders
   * Create a new order
   */
  createOrder: async (req, res) => {
    try {
      const order = await orderService.createOrder(req.body);
      res.status(201).json({
        message: "Order created successfully",
        order,
      });
    } catch (error) {
      // Business-logic errors thrown with { status, message }
      if (error.status) {
        return res.status(error.status).json({ message: error.message });
      }
      console.error("Error in createOrder:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },

  /**
   * GET /api/orders
   * Get all orders (admin)
   */
  getOrders: async (req, res) => {
    try {
      const orders = await orderService.getAllOrders();
      res.status(200).json(orders);
    } catch (error) {
      console.error("Error in getOrders:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
};

export default orderController;
