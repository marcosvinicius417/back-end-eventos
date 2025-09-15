import { Event } from "../models/event";

export class EventRepository {
  private events: Event[] = [];

  public findAll(): Event[] {
    return this.events;
  }

  public findById(id: string): Event | undefined {
    return this.events.find((event) => event.id === id);
  }

  public create(event: Event): Event {
    this.events.push(event);
    return event;
  }

  public update(id: string, updatedEvent: Partial<Event>): Event | undefined {
    const event = this.findById(id);
    if (event) {
      Object.assign(event, updatedEvent);
      return event;
    }
    return undefined;
  }

  public delete(id: string): boolean {
    const index = this.events.findIndex((event) => event.id === id);
    if (index === -1) return false;
    this.events.splice(index, 1);
    return true;
  }
}
