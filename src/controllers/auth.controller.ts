import { Request, Response } from "express";

import AuthService from "../services/auth.service";

class AuthController {
  authService: AuthService;
  constructor() {
    this.authService = new AuthService();
  }

  register(req: Request, res: Response) {
    const { email, password } = req.body;
    const response = this.authService.register(email, password);
    return res.json(response);
  }

  login(req: Request, res: Response) {
    console.log(req.user);
    res.json({ message: "login" });
  }

  logout(req: Request, res: Response) {
    return res.json({ message: "logout" });
  }
}

export default AuthController;
