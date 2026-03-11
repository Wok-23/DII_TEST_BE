"use strict";
const { hashPassword } = require("../../helpers/bcrypt");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const users = await queryInterface.bulkInsert(
      "Users",
      [
        {
          fullName: "User Test2",
          username: "test2",
          password: hashPassword("test12345"),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      { returning: true },
    );

    return await queryInterface.bulkInsert("UserRoles", [
      {
        UserId: users[0].id,
        RoleId: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {},
};
