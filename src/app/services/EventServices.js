import { EventRepository } from "../repositories/EventRepository.js";
import { UserRepository } from "../repositories/UserRepository.js";
import { AppError } from "../../errors/AppErrors.js";
import { redisClient } from "../../database/index.js";

class EventServices {
  async createEvent(data, userId) {
    const eventExist = await EventRepository.FindEventByTitle(data.title);
    const user = await UserRepository.FindById(userId);

    if (eventExist) {
      throw new AppError("Já existe um evento com esse nome cadastrado", 409);
    }

    const event = await EventRepository.CreateEvent(data);

    await event.addUser(user, {
      through: {
        event_id: event.id,
        role: "organizer",
        status: "confirmed",
        attended: true,
      },
    });
    return event;
  }

  async allEvents() {
    const eventsFromCache = await redisClient.get("events");

    if (eventsFromCache) {
      return JSON.parse(eventsFromCache);
    }

    const events = await EventRepository.FindAllEvents();

    await redisClient.set("events", JSON.stringify(events), { EX: 10 });

    if (events.length < 1) {
      return "Ainda não existe eventos cadastrados";
    }

    return events;
  }

  async updateEvent(eventId, data) {
    const event = await EventRepository.FindEventById(eventId);

    if (!event) {
      throw new AppError("Evento não encontrado!", 404);
    }

    event.update(data);

    return event;
  }

  async deleteEvent(eventId) {
    const event = await EventRepository.FindEventById(eventId);

    if (!event) {
      throw new AppError("Evento não encontrado!", 404);
    }

    event.destroy();

    return event;
  }

  async subscribeEvent(userId, eventId) {
    const user = await UserRepository.FindById(userId);
    const event = await EventRepository.FindEventById(eventId);

    if (!user || !event) {
      throw new AppError("Erro ao se cadastrar no evento", 400);
    }

    event.addUser(user, {
      through: {
        role: "guest",
        status: "confirmed",
        attended: false,
      },
    });

    return event;
  }
}

export default new EventServices();
