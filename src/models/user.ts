import { randomUUID } from "crypto";

type UserInput = {
  readonly name: string;
  readonly email: string;
  readonly token: string;
  readonly birthDate: string;
  readonly phone: string;
};

export class User {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly token: string;
  readonly birthDate: string;
  readonly phone: string;
  readonly createdAt: Date;
  registeredEvents: string[];

  constructor(input: UserInput) {
    this.id = randomUUID();
    this.name = input.name;
    this.email = input.email;
    this.token = input.token;
    this.birthDate = input.birthDate;
    this.phone = input.phone;
    this.createdAt = new Date();
    this.registeredEvents = [];
  }
}
