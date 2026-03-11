"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class RoleMenu extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      RoleMenu.belongsTo(models.Menu);
      RoleMenu.belongsTo(models.Role);
    }
  }
  RoleMenu.init(
    {
      RoleId: {
        allowNull: false,
        type: DataTypes.INTEGER,
      },
      MenuId: {
        allowNull: false,
        type: DataTypes.INTEGER,
      },
    },
    {
      sequelize,
      modelName: "RoleMenu",
    },
  );
  return RoleMenu;
};
