import orderController from "../controller/order.controller.js";
import authorizeRoles from "../middleware/authorizeRoles.js";

const orderRouter = (router) => {
  router.post("/api/orders", orderController.createOrder);
  router.get(
    "/api/orders",
    authorizeRoles("seller", "admin"),
    orderController.getOrders
  );
};

export default orderRouter;
