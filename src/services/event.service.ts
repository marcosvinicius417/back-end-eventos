import Event, { InputEvent } from "../models/event";
import { EventRepository } from "../repositories/event.repository";

export class EventService {
  constructor(private eventRepository: EventRepository) {}

  async createEvent(event: Omit<InputEvent, "id" | "createdAt" | "updatedAt">) {
    const eventModel = new Event(event);
    return this.eventRepository.create(eventModel);
  }

  public updateEvent(
    id: string,
    updatedEvent: Omit<InputEvent, "id" | "createdAt" | "updatedAt">
  ): Event {
    const event = this.eventRepository.findById(id);
    if (!event) throw new Error("Evento não encontrado");

    event.update(updatedEvent);

    return this.eventRepository.update(id, updatedEvent)!;
  }

  public deleteEvent(id: string): boolean {
    const deleted = this.eventRepository.delete(id);
    if (!deleted) throw new Error("Evento não encontrado");
    return deleted;
  }

  async list(): Promise<Event[]> {
    return this.eventRepository.findAll();
  }
}
