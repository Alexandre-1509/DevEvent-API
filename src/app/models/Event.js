import Sequelize, { Model } from "sequelize";

class Event extends Model {
  static init(sequelize) {
    super.init(
      {
        title: Sequelize.STRING,
        description: Sequelize.STRING,
        date: Sequelize.DATE,
        vacancy_limits: Sequelize.INTEGER,
      },
      {
        sequelize,
        tableName: "events",
      },
    );

    return this;
  }

  static associate(models) {
    this.belongsToMany(models.User, {
      through: models.EventSubscriptions,
      foreignKey: "event_id",
      as: "user",
    });
  }
}

export default Event;
