import { v4 } from "uuid";
import Event from "../models/Event.js";
import User from "../models/User.js";

export class EventRepository {
  static async FindEventByTitle(title) {
    return await Event.findOne({
      where: {
        title,
      },
      attributes: ["id", "title", "description", "date", "vacancy_limits"],
    });
  }

  static async FindEventById(id) {
    return await Event.findByPk(id, {
      attributes: ["id", "title", "description", "date", "vacancy_limits"],
    });
  }

  static async FindAllEvents() {
    return await Event.findAll({
      attributes: ["id", "title", "description", "date", "vacancy_limits"],
    });
  }

  static async CreateEvent(data) {
    return await Event.create({
      id: v4(),
      ...data,
    });
  }
}
