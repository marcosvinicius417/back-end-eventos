import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";

export class AuthController {
  constructor(private authService: AuthService) { }

  async login(req: Request, res: Response): Promise<Response> {
    const { email, password } = req.body;
    try {
      const result = await this.authService.login(email, password);
      return res.status(200).json(result);
    } catch (error: unknown) {
      return res.status(401).json({ error: (error as Error).message });
    }
  }
}
