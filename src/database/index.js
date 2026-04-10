import { Sequelize } from "sequelize";
import User from "../app/models/User.js";
import Event from "../app/models/Event.js";
import EventSubscriptions from "../app/models/EventSubscriptions.js";
import dbConfig from "../config/database.cjs";
import { createClient } from "redis";
const models = [User, Event, EventSubscriptions];

class Database {
  constructor() {
    this.init();
    this.redis();
  }

  init() {
    this.connection = new Sequelize(dbConfig);
    models
      .map((model) => model.init(this.connection))
      .map(
        (model) => model.associate && model.associate(this.connection.models),
      );
  }

  async redis() {
    this.redisClient = createClient({
      url: `redis://${process.env.REDIS_HOST || "localhost"}:6379`,
    });

    this.redisClient.on("error", (err) =>
      console.error("Redis client error: ", err),
    );

    try {
      await this.redisClient.connect();
      console.log("Successfully connected to Redis");
    } catch {
      console.error("Could not connect to Redis", err);
    }
  }
}

const database = new Database();
export const redisClient = database.redisClient;
export default database;
