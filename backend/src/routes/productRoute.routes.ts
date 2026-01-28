import { Router } from "express";
import { validateBody } from "../middlewares/body.validator.middleware";
import { productSchema } from "../validation/product.validation";
import { ProductController } from "../controller/product.controller";
import { authenticate, authorize } from "../middlewares/auth.middleware";
import { userRole } from "../entities/User.entity";

export const productRoute=Router()

productRoute.post("/insert",authenticate,authorize(userRole.MANAGER),validateBody(productSchema),ProductController.addProduct)

productRoute.get("/all",ProductController.getAllProducts)