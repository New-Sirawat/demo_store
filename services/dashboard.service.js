import Order from "../models/order.js";
import Product from "../models/product.js";

const dashboardService = {
  /**
   * Get admin dashboard: system-wide totals.
   */
  getAdminDashboard: async () => {
    const [orders, totalProducts] = await Promise.all([
      Order.find({ status: { $ne: "cancelled" } }),
      Product.countDocuments(),
    ]);

    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0);

    return {
      role: "admin",
      totalRevenue,
      totalOrders,
      totalProducts,
    };
  },

  /**
   * Get seller dashboard: totals scoped to the seller's own products.
   * @param {string} sellerId - The ObjectId of the seller (User)
   */
  getSellerDashboard: async (sellerId) => {
    // Find all products owned by this seller
    const sellerProducts = await Product.find({ seller: sellerId });
    const sellerProductIds = sellerProducts.map((p) => p._id.toString());

    // Find all non-cancelled orders that contain at least one of the seller's products
    const allOrders = await Order.find({ status: { $ne: "cancelled" } });

    let sellerRevenue = 0;
    let sellerOrderCount = 0;

    for (const order of allOrders) {
      let orderContainsSellerProduct = false;

      for (const item of order.cartItems) {
        if (sellerProductIds.includes(item.productId.toString())) {
          sellerRevenue += item.price * item.quantity;
          orderContainsSellerProduct = true;
        }
      }

      if (orderContainsSellerProduct) {
        sellerOrderCount++;
      }
    }

    const totalStock = sellerProducts.reduce((sum, p) => sum + p.stock, 0);

    return {
      role: "seller",
      totalRevenue: sellerRevenue,
      totalOrders: sellerOrderCount,
      totalProducts: sellerProducts.length,
      totalStock,
    };
  },
};

export default dashboardService;
