import orderService from "../services/order.service.js";

const orderController = {
  /**
   * POST /api/orders
   * Create a new order with payment method handling
   */
  createOrder: async (req, res) => {
    try {
      const order = await orderService.createOrder(req.body);
      const port = process.env.API_PORT || 3000;

      // Build response based on payment method
      const response = {
        message: "Order created successfully",
        order,
      };

      if (order.paymentMethod === "promptpay") {
        response.paymentInfo = "โอนเงินมาที่เบอร์ PromptPay: 0909512583";
      } else if (order.paymentMethod === "qr_code") {
        response.qrImageUrl = `http://localhost:${port}/promptpay-qr.jpg`;
      } else if (order.paymentMethod === "cod") {
        response.paymentInfo = "ชำระเงินปลายทาง (Cash on Delivery)";
      }

      res.status(201).json(response);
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
   * Get all orders (seller/admin only — protected by middleware)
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
