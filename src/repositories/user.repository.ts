import { User } from "../models/user";

export class UserRepository {
  private users: User[] = [];

  async findAll(): Promise<User[]> {
    return this.users;
  }

  async findById(id: string): Promise<User | undefined> {
    return this.users.find((user) => user.id === id);
  }

  async create(user: User): Promise<User> {
    this.users.push(user);
    return user;
  }

  async findByEmailAndToken(
    email: string,
    token: string
  ): Promise<User | undefined> {
    return this.users.find(
      (user) => user.email === email && user.token === token
    );
  }

  async registerEvent(userId: string, eventId: string): Promise<void> {
    const user = this.users.find((u) => u.id === userId);
    if (!user) throw new Error("Usuário não encontrado");

    if (!user.registeredEvents) user.registeredEvents = [];
    if (!user.registeredEvents.includes(eventId)) {
      user.registeredEvents.push(eventId);
    }
  }

  async listRegisteredEvents(userId: string): Promise<string[]> {
    const user = this.users.find((u) => u.id === userId);
    if (!user) throw new Error("Usuário não encontrado");

    return user.registeredEvents || [];
  }
}
