import express from 'express'
import userRouter from "./user.router.js"
import categoryRouter from "./category.router.js"
import productRouter from "./product.router.js"
import orderRouter from "./order.router.js"
import reviewRouter from "./review.router.js"
import dashboardRouter from "./dashboard.router.js"

const router = express.Router();
userRouter(router);
categoryRouter(router);
productRouter(router);
orderRouter(router);
reviewRouter(router);
dashboardRouter(router);

export default router
