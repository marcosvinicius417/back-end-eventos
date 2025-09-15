import { Request, Response } from "express";
import { EventService } from "../services/event.service";

export class EventController {
  constructor(private eventService: EventService) {}

  public createEvent = async (req: Request, res: Response): Promise<void> => {
    const { title, date, location, description, status, category, price } =
      req.body;

    try {
      const newEvent = await this.eventService.createEvent({
        title,
        date,
        location,
        description,
        status,
        category,
        price,
      });

      res.status(201).json(newEvent);
    } catch (error) {
      res.status(500).json({ message: "Erro ao criar evento" });
    }
  };

  public updateEvent = (req: Request, res: Response): void => {
    const id = req.params.id;
    const { title, date, location, description, status, category, price } =
      req.body;

    try {
      const updatedEvent = this.eventService.updateEvent(id, {
        title,
        date,
        location,
        description,
        status,
        category,
        price,
      });

      res.json(updatedEvent);
    } catch (error) {
      res.status(404).json({ message: "Evento não encontrado" });
    }
  };

  public deleteEvent = (req: Request, res: Response): void => {
    const id = req.params.id;
    try {
      this.eventService.deleteEvent(id);

      res.status(204).send();
    } catch (error) {
      res.status(404).json({ message: "Evento não encontrado" });
    }
  };

  public listEvents = async (req: Request, res: Response): Promise<void> => {
    try {
      const events = await this.eventService.list();

      res.status(200).json(events);
    } catch (error) {
      res.status(500).json({ message: "Erro ao listar eventos" });
    }
  };
}
