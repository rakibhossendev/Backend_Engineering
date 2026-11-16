import { Router } from "express";
import { getProductData } from "../controllers/product.controller.js";

const productRouter = Router();

productRouter.get("/product",getProductData);

export default productRouter;