import { randomBytes, randomUUID } from "crypto";

export type InputEvent = {
  id: number;
  title: string;
  description: string;
  location: string;
  date: string
  status: 'Ativo' | 'Cancelado' | 'Esgotado' | 'Encerrado';
  category: string;
  price: number;
  createdAt: Date;
  updatedAt?: Date;
}

export class Event {

  readonly id: string;
  title: string;
  description: string;
  location: string;
  status: 'Ativo' | 'Cancelado' | 'Esgotado' | 'Encerrado';
  category: string;
  price: number;
  date: string;
  readonly createdAt: Date;
  updatedAt?: Date;
  constructor(input: Omit<InputEvent, 'id' | 'createdAt' | 'updatedAt'>) {
    this.id = randomUUID();
    this.title = input.title;
    this.description = input.description;
    this.location = input.location;
    this.status = input.status;
    this.category = input.category;
    this.price = input.price;
    this.date = input.date;
    this.createdAt = new Date();
  }

  update(input: Omit<InputEvent, 'id' | 'createdAt' | 'updatedAt'>) {
    this.title = input.title || this.title;
    this.description = input.description || this.description;
    this.location = input.location || this.location;
    this.status = input.status || this.status;
    this.category = input.category || this.category;
    this.price = input.price || this.price;
    this.date = input.date || this.date;
    this.updatedAt = new Date();
  }
}

export default Event;
