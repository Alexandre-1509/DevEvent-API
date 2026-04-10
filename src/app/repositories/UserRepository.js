import User from "../models/User.js";
import Event from "../models/Event.js";
import { v4 } from "uuid";

export class UserRepository {
  static async FindByEmail(email) {
    return await User.findOne({
      where: {
        email,
      },
      attributes: ["id", "name", "email", "password"],
    });
  }

  static async FindById(id) {
    return await User.findByPk(id, {
      attributes: ["id", "name", "email", "password"],
    });
  }

  static async CreateUser(data, hash) {
    return await User.create({
      id: v4(),
      ...data,
      password: hash,
    });
  }

  static async ShowMyEnvents() {
    return await User.findAll({
      attributes: [],
      include: {
        model: Event,
        as: "event",
        attributes: ["id", "title", "description", "date", "vacancy_limits"],
        required: true,
        through: {
          attributes: ["role", "status", "attended"],
          where: {
            role: "organizer",
          },
        },
      },
    });
  }
}
