import Sequelize, { Model } from "sequelize";

class EventSubscriptions extends Model {
  static init(sequelize) {
    super.init(
      {
        user_id: Sequelize.UUID,
        event_id: Sequelize.UUID,
        role: Sequelize.ENUM("organizer", "moderator", "guest"),
        status: Sequelize.ENUM("confirmed", "waitlist"),
        attended: Sequelize.BOOLEAN,
      },
      {
        sequelize,
        tableName: "event_subscriptions",
      },
    );
    return this;
  }
}

export default EventSubscriptions;
