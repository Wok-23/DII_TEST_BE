"use strict";
const { hashPassword } = require("../../helpers/bcrypt");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. Insert Users
    const users = await queryInterface.bulkInsert(
      "Users",
      [
        {
          fullName: "User Test",
          username: "test",
          password: hashPassword("test12345"),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      { returning: true },
    );

    // 2. Insert Roles
    const roles = await queryInterface.bulkInsert(
      "Roles",
      [
        { name: "Admin", createdAt: new Date(), updatedAt: new Date() },
        { name: "Staff", createdAt: new Date(), updatedAt: new Date() },
      ],
      { returning: true },
    );

    // 3. Insert UserRoles (Jabatan Ganda)
    await queryInterface.bulkInsert("UserRoles", [
      {
        UserId: users[0].id,
        RoleId: roles[0].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        UserId: users[0].id,
        RoleId: roles[1].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);

    // 4. Insert Menus - Level 1
    const menuLvl1 = await queryInterface.bulkInsert(
      "Menus",
      [
        {
          name: "Menu 1",
          url: "/menu-1",
          priority: 1,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Menu 2",
          url: "/menu-2",
          priority: 2,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Menu 3",
          url: "/menu-3",
          priority: 3,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      { returning: true },
    );

    // Level 2
    const menuLvl2 = await queryInterface.bulkInsert(
      "Menus",
      [
        {
          name: "Menu 1.1",
          url: "/m1-1",
          parent_id: menuLvl1[0].id,
          priority: 1,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Menu 1.2",
          url: "/m1-2",
          parent_id: menuLvl1[0].id,
          priority: 2,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Menu 2.2",
          url: "/m2-2",
          parent_id: menuLvl1[1].id,
          priority: 1,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      { returning: true },
    );

    // Level 3
    const menuLvl3 = await queryInterface.bulkInsert(
      "Menus",
      [
        {
          name: "Menu 1.2.1",
          url: "/m1-2-1",
          parent_id: menuLvl2[1].id,
          priority: 1,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Menu 2.2.2",
          url: "/m2-2-2",
          parent_id: menuLvl2[2].id,
          priority: 1,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      { returning: true },
    );

    // Level 4 (Jangan pakai 'return' di sini agar kode bawah jalan)
    await queryInterface.bulkInsert("Menus", [
      {
        name: "Menu 2.2.2.1",
        url: "/m2-2-2-1",
        parent_id: menuLvl3[1].id,
        priority: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);

    // 5. Ambil semua menu untuk mapping RoleMenus
    const [allMenus] = await queryInterface.sequelize.query(
      `SELECT id, name FROM "Menus";`,
    );
    const adminRole = roles[0];
    const staffRole = roles[1];

    let roleMenuData = [];

    // Admin: Akses semua menu
    allMenus.forEach((menu) => {
      roleMenuData.push({
        RoleId: adminRole.id,
        MenuId: menu.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });

    // Staff: Hanya Menu 2
    const staffMenus = allMenus.filter((m) => m.name.includes("Menu 2"));
    staffMenus.forEach((menu) => {
      roleMenuData.push({
        RoleId: staffRole.id,
        MenuId: menu.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });

    return queryInterface.bulkInsert("RoleMenus", roleMenuData);
  },

  async down(queryInterface, Sequelize) {
    // Menghapus data dengan urutan terbalik untuk menghindari error Foreign Key constraint
    await queryInterface.bulkDelete("RoleMenus", null, {});
    await queryInterface.bulkDelete("UserRoles", null, {});
    await queryInterface.bulkDelete("Menus", null, {});
    await queryInterface.bulkDelete("Roles", null, {});
    return queryInterface.bulkDelete("Users", null, {});
  },
};
