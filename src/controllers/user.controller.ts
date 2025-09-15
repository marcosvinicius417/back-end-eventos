import { UserService } from "../services/user.service";
import { Request, Response } from "express";

export class UserController {
  constructor(private userService: UserService) {}

  public create = async (req: Request, res: Response) => {
    try {
      const userData = req.body;
      const user = await this.userService.createUser(userData);
      res.status(201).json(user);
    } catch (error: unknown) {
      res.status(500).json({ error: (error as Error).message });
    }
  };

  public registerEvent = async (req: Request, res: Response) => {
    const userId = req.params.userId;
    const eventId = req.params.eventId;

    try {
      await this.userService.registerEvent(userId, eventId);
      res.status(200).json({ message: "Inscrição realizada com sucesso!" });
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  };

  public listRegisteredEvents = async (req: Request, res: Response) => {
    const userId = req.params.userId;

    try {
      const events = await this.userService.listRegisteredEvents(userId);
      res.status(200).json(events);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  };
}
