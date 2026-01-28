import { Router } from "express";
import { authenticate, authorize } from "../middlewares/auth.middleware";
import { userRole } from "../entities/User.entity";
import { validateBody } from "../middlewares/body.validator.middleware";
import { StoreController } from "../controller/store.controller";
import { StoreSchema } from "../validation/store.validation";
import { purchaseSchema } from "../validation/product.validation";

export const storeRoute=Router()

storeRoute.post("/insert",authenticate,authorize(userRole.MANAGER),validateBody(StoreSchema),StoreController.createStore)

storeRoute.post("/order",authenticate,authorize(userRole.MANAGER),validateBody(purchaseSchema),StoreController.addProductToWarehouse)

storeRoute.get("/all",StoreController.getAllStore)
storeRoute.get('/:storeId',StoreController.findProductInStore)