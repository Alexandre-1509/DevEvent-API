import Sequelize, { Model } from "sequelize";

class User extends Model {
  toJSON() {
    const values = { ...this.get() };
    delete values.password;
    return values;
  }

  static init(sequelize) {
    super.init(
      {
        name: Sequelize.STRING,
        email: Sequelize.STRING,
        password: Sequelize.STRING,
      },
      {
        sequelize,
        tableName: "users",
      },
    );
    return this;
  }

  static associate(models) {
    this.belongsToMany(models.Event, {
      through: models.EventSubscriptions,
      foreignKey: "user_id",
      as: "event",
    });
  }
}

export default User;
