import dashboardController from "../controller/dashboard.controller.js";
import authorizeRoles from "../middleware/authorizeRoles.js";

const dashboardRouter = (router) => {
  router.get(
    "/api/dashboard",
    authorizeRoles("seller", "admin"),
    dashboardController.getDashboard
  );
};

export default dashboardRouter;
