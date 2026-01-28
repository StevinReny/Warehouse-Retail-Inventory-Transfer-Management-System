import { Router } from "express";
import { validateBody } from "../middlewares/body.validator.middleware";
import { loginSchema, registerSchema } from "../validation/auth.validation";
import { AuthController } from "../controller/auth.controller";

export const authRoutes=Router()

authRoutes.post("/signup",validateBody(registerSchema),AuthController.register)
authRoutes.post("/login",validateBody(loginSchema),AuthController.login)

