import express from 'express'
import userRouter from "./user.router.js"
import categoryRouter from "./category.router.js"
import productRouter from "./product.router.js"

const router = express.Router();
userRouter(router);
categoryRouter(router);
productRouter(router);

export default router
