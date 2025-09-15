import { User } from "../models/user";
import { EventRepository } from "../repositories/event.repository";
import { UserRepository } from "../repositories/user.repository";
import Event from "../models/event";

export class UserService {
  constructor(
    private userRepository: UserRepository,
    private eventRepository: EventRepository
  ) {}

  async findUserById(id: string): Promise<User | undefined> {
    return this.userRepository.findById(id);
  }

  async createUser(user: any): Promise<User> {
    try {
      const userModel = new User(user);
      return this.userRepository.create(userModel);
    } catch (error) {
      throw new Error("Erro ao criar usuário");
    }
  }

  async registerEvent(userId: string, eventId: string): Promise<void> {
    const event = await this.eventRepository.findById(eventId);
    if (!event) throw new Error("Evento não encontrado");

    await this.userRepository.registerEvent(userId, eventId);
  }

  async listRegisteredEvents(userId: string): Promise<Event[]> {
    const eventIds = await this.userRepository.listRegisteredEvents(userId);
    const events: Event[] = [];

    for (const id of eventIds) {
      const event = await this.eventRepository.findById(id);
      if (event) events.push(event);
    }

    return events;
  }
}
