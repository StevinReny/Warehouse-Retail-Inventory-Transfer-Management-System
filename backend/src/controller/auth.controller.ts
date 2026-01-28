import { NextFunction, Response, Request } from "express";
import { AuthService } from "../service/auth.service";
import { ApiError } from "../utils/apiError";
import bcrypt, { compare } from "bcrypt";
import { generateAccessToken } from "../utils/token";
import { instanceToPlain } from "class-transformer";

export class AuthController {
  static register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userName, role, password } = req.body;
      const user = await AuthService.findUserName(userName);
      if (user) {
        throw new ApiError("UserName already exists", 409);
      }
      const hashPassword = await bcrypt.hash(password, 5);
      const registerUser = await AuthService.createUser({
        userName,
        role,
        password: hashPassword,
      });
      return res
        .status(201)
        .json({
          message: "Successfully inserted",
          success: true,
          data: instanceToPlain(registerUser),
        });
    } catch (error) {
      next(error);
    }
  };

  static login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userName, password } = req.body;
      const user = await AuthService.findUserName(userName);
      if (!user) {
        throw new ApiError("Invalid User", 404);
      }
      const check = await bcrypt.compare(password, user.password);
      if (!check) {
        throw new ApiError("Invalid User", 400);
      }
      const payload = {
        userId: user.userId,
        userName: user.userName,
        role: user.role,
      };
      const accessToken = generateAccessToken(payload);
      return res
        .status(200)
        .json({
          message: "Successfully logged in",
          success: true,
          data: { user: instanceToPlain(user), accessToken },
        });
    } catch (error) {
      next(error);
    }
  };
}
