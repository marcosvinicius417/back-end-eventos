import { Router } from "express";
import { EventController } from "../controllers/event.controller";
import { UserRepository } from "../repositories/user.repository";
import { UserService } from "../services/user.service";
import { UserController } from "../controllers/user.controller";
import { validate } from "./middlewares/validation.middlaware";
import { createUserSchema } from "./validation/create-user.schema";
import { EventRepository } from "../repositories/event.repository";
import { EventService } from "../services/event.service";
import { createEventSchema } from "./validation/create-event.schema";
import { AuthService } from "../services/auth.service";
import { AuthController } from "../controllers/auth.controller";
import { loginSchema } from "./validation/auth.schema";

const router = Router();
const eventRepository = new EventRepository();
const eventService = new EventService(eventRepository);
const eventController = new EventController(eventService);

const userRepository = new UserRepository();
const userService = new UserService(userRepository, eventRepository);
const userController = new UserController(userService);

const authService = new AuthService(userRepository);
const authController = new AuthController(authService);

router.post("/login", validate(loginSchema), (req, res) =>
  authController.login(req, res)
);

router.post("/events", validate(createEventSchema), (req, res) =>
  eventController.createEvent(req, res)
);

router.get("/events", (req, res) => eventController.listEvents(req, res));

router.put("/events/:id", validate(createEventSchema), (req, res) =>
  eventController.updateEvent(req, res)
);

router.delete("/events/:id", (req, res) =>
  eventController.deleteEvent(req, res)
);

router.post("/users", validate(createUserSchema), (req, res) =>
  userController.create(req, res)
);

router.post("/users/:userId/events/:eventId", (req, res) =>
  userController.registerEvent(req, res)
);

router.get("/users/:userId/events", (req, res) =>
  userController.listRegisteredEvents(req, res)
);

export default router;
