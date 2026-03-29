import { Router } from "express";
import AuthController from "../controllers/auth.controller";
import AuthMiddleware from "../middleware/auth.middleware";

const authRouter = Router();

const authController = new AuthController();
const authMiddleware = new AuthMiddleware();

authRouter.post("/login", authMiddleware.login(), authController.login);

authRouter.post("/register", authController.register);

authRouter.post("/logout", authController.logout);

export default authRouter;
