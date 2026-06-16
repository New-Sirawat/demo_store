import Order from "../models/order.js";
import Product from "../models/product.js";

const dashboardService = {
  /**
   * Get admin dashboard: system-wide totals.
   */
  getAdminDashboard: async (sellerIdQuery = null) => {
    const [orders, totalProducts] = await Promise.all([
      Order.find({ status: { $ne: "cancelled" } }),
      Product.countDocuments(),
    ]);

    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0);

    const result = {
      role: "admin",
      totalRevenue,
      totalOrders,
      totalProducts,
    };

    if (sellerIdQuery) {
      const sellerProducts = await Product.find({ seller: sellerIdQuery }).select("name stock");
      result.stockByProduct = sellerProducts.map((p) => ({
        productId: p._id,
        name: p.name,
        stock: p.stock,
      }));
    } else {
      const products = await Product.find().populate("seller", "name");
      const stockMap = {};

      for (const p of products) {
        const sId = p.seller ? p.seller._id.toString() : "unassigned";
        const sName = p.seller ? p.seller.name : "Unassigned";

        if (!stockMap[sId]) {
          stockMap[sId] = { sellerId: sId, sellerName: sName, totalStock: 0 };
        }
        stockMap[sId].totalStock += p.stock;
      }

      result.stockBySeller = Object.values(stockMap);
    }

    return result;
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
    const stockByProduct = sellerProducts.map((p) => ({
      productId: p._id,
      name: p.name,
      stock: p.stock,
    }));

    return {
      role: "seller",
      totalRevenue: sellerRevenue,
      totalOrders: sellerOrderCount,
      totalProducts: sellerProducts.length,
      totalStock,
      stockByProduct,
    };
  },
};

export default dashboardService;
