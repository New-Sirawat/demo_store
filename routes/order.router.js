import orderController from "../controller/order.controller.js";

const orderRouter = (router) => {
  router.post("/api/orders", orderController.createOrder);
  router.get("/api/orders", orderController.getOrders);
};

export default orderRouter;
