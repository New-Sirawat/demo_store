import Order from "../models/order.js";
import Product from "../models/product.js";

const orderService = {
  /**
   * Create a new order.
   * - Validates that all products exist and have sufficient stock
   * - Calculates totalPrice from actual product prices in DB
   * - Deducts stock for each product
   * @param {Object} orderData - { customerName, customerEmail, customerPhone, cartItems: [{ productId, quantity }] }
   */
  createOrder: async (orderData) => {
    const { customerName, customerEmail, customerPhone, cartItems, paymentMethod } = orderData;

    // --- Validate required fields ---
    if (!customerName || !customerEmail || !customerPhone) {
      throw { status: 400, message: "customerName, customerEmail, and customerPhone are required" };
    }

    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      throw { status: 400, message: "cartItems must be a non-empty array" };
    }

    // --- Validate payment method ---
    const validPaymentMethods = ["promptpay", "qr_code", "cod"];
    if (!paymentMethod || !validPaymentMethods.includes(paymentMethod)) {
      throw { status: 400, message: `paymentMethod is required and must be one of: ${validPaymentMethods.join(", ")}` };
    }

    // --- Validate each cart item has productId and quantity ---
    for (const item of cartItems) {
      if (!item.productId || !item.quantity || item.quantity < 1) {
        throw { status: 400, message: "Each cart item must have a valid productId and quantity >= 1" };
      }
    }

    // --- Fetch all referenced products in a single query ---
    const productIds = cartItems.map((item) => item.productId);
    const products = await Product.find({ _id: { $in: productIds } });

    if (products.length !== productIds.length) {
      const foundIds = products.map((p) => p._id.toString());
      const missingIds = productIds.filter((id) => !foundIds.includes(id));
      throw { status: 404, message: `Products not found: ${missingIds.join(", ")}` };
    }

    // --- Build a lookup map for quick access ---
    const productMap = {};
    for (const product of products) {
      productMap[product._id.toString()] = product;
    }

    // --- Validate stock and build final cart items with server-side pricing ---
    const finalCartItems = [];
    let totalPrice = 0;

    for (const item of cartItems) {
      const product = productMap[item.productId];

      if (product.stock < item.quantity) {
        throw {
          status: 400,
          message: `Insufficient stock for "${product.name}". Available: ${product.stock}, Requested: ${item.quantity}`,
        };
      }

      const lineTotal = product.price * item.quantity;
      totalPrice += lineTotal;

      finalCartItems.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      });
    }

    // --- Deduct stock for each product ---
    const stockUpdates = cartItems.map((item) =>
      Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: -item.quantity },
      })
    );
    await Promise.all(stockUpdates);

    // --- Determine payment status ---
    const paymentStatus = "pending";

    // --- Save order ---
    const order = new Order({
      customerName,
      customerEmail,
      customerPhone,
      cartItems: finalCartItems,
      totalPrice,
      status: "pending",
      paymentMethod,
      paymentStatus,
    });

    return await order.save();
  },

  /**
   * Get all orders, newest first.
   */
  getAllOrders: async () => {
    try {
      const orders = await Order.find().sort({ createdAt: -1 });
      return orders;
    } catch (error) {
      console.error("Error fetching orders:", error);
      throw error;
    }
  },
};

export default orderService;
