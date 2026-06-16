import dashboardService from "../services/dashboard.service.js";

const dashboardController = {
  /**
   * GET /api/dashboard
   * Role-gated: seller sees own data, admin sees system-wide data.
   */
  getDashboard: async (req, res) => {
    try {
      const { role, _id: userId } = req.user;

      if (role === "admin") {
        const { sellerId } = req.query;
        const data = await dashboardService.getAdminDashboard(sellerId);
        return res.status(200).json(data);
      }

      if (role === "seller") {
        const data = await dashboardService.getSellerDashboard(userId);
        return res.status(200).json(data);
      }

      // Should not reach here due to middleware, but just in case
      return res.status(403).json({ message: "Forbidden" });
    } catch (error) {
      console.error("Error in getDashboard:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
};

export default dashboardController;
