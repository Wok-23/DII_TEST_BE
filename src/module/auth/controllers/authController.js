const { User } = require("../../../database/models");
const { UserRole } = require("../../../database/models");
const { RoleMenu } = require("../../../database/models");
const { Role } = require("../../../database/models");
const { Menu } = require("../../../database/models");
const { comparePassword } = require("../../../helpers/bcrypt");
const { generateToken } = require("../../../helpers/jwt");

class AuthController {
  static async readAll(req, res, next) {
    try {
      const users = await User.findAll({
        distinct: true,
        attributes: ["id", "fullName", "username", "password", "token"],
        include: [
          {
            model: UserRole,
            required: true,
            attributes: ["id", "UserId", "RoleId"],
            include: [
              {
                model: Role,
                required: true,
                attributes: ["id", "name"],
                include: [
                  {
                    model: RoleMenu,
                    required: true,
                    attributes: ["id", "RoleId", "MenuId"],
                    include: [
                      {
                        model: Menu,
                        required: true,
                        attributes: [
                          "id",
                          "name",
                          "url",
                          "parent_id",
                          "priority",
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      });
      res.status(200).json({
        status: 201,
        message: "Data fetched",
        data: users,
      });
    } catch (error) {
      next(error);
    }
  }
  static async login(req, res, next) {
    const { username, password } = req.body;
    try {
      if (!username || !password) {
        throw { status: 400, message: "Username or password is invalid" };
      }
      const user = await User.findOne({
        where: { username },
        attributes: ["id", "fullName", "username", "password", "token"],
        include: [
          {
            model: UserRole,
            required: false,
            attributes: ["id", "UserId", "RoleId"],
            include: [
              {
                model: Role,
                required: false,
                attributes: ["id", "name"],
                include: [
                  {
                    model: RoleMenu,
                    required: false,
                    attributes: ["id", "RoleId", "MenuId"],
                    include: [
                      {
                        model: Menu,
                        required: false,
                        attributes: [
                          "id",
                          "name",
                          "url",
                          "parent_id",
                          "priority",
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      });
      if (!user) {
        throw { status: 400, message: "Username or password is invalid" };
      }
      if (!comparePassword(password, user.password)) {
        throw { status: 400, message: "Username or password is invalid" };
      }
      const availableRoles = await user.UserRoles.map((ur) => ({
        id: ur.Role.id,
        name: ur.Role.name,
      }));

      let responseData = {
        id: user.id,
        fullName: user.fullName,
        username: user.username,
        isMultipleRole: availableRoles.length > 1,
      };

      if (responseData.isMultipleRole) {
        responseData.UserRoles = availableRoles;
      } else {
        responseData.UserRoles = user.UserRoles;
      }

      const payloadJwt = {
        id: user.id,
        username: user.username,
        fullName: user.fullName,
      };

      const token = generateToken(payloadJwt);

      user.token = token;

      responseData.token = token;

      await user.save();

      res.cookie(`X-TOKEN`, token, { httpOnly: true });

      res.status(200).json({
        status: 201,
        message: responseData.isMultipleRole
          ? "Please select your role"
          : "Data fetched",
        data: responseData,
      });
    } catch (error) {
      next(error);
    }
  }
  static async selectRole(req, res, next) {
    const { UserId, RoleId } = req.body;
    try {
      if (!UserId || !RoleId) {
        throw { status: 400, message: "Role is invalid" };
      }
      const userRole = await UserRole.findOne({
        where: { UserId, RoleId },
        attributes: ["id", "UserId", "RoleId"],
        include: [
          {
            model: Role,
            required: false,
            attributes: ["id", "name"],
            include: [
              {
                model: RoleMenu,
                required: false,
                attributes: ["id", "RoleId", "MenuId"],
                include: [
                  {
                    model: Menu,
                    required: false,
                    attributes: ["id", "name", "url", "parent_id", "priority"],
                  },
                ],
              },
            ],
          },
        ],
      });
      if (!userRole) {
        throw { status: 400, message: "Role is invalid" };
      }

      res.status(200).json({
        status: 200,
        message: "Data fetched",
        data: userRole,
      });
    } catch (error) {
      next(error);
    }
  }
  static async logout(req, res, next) {
    const token = req.headers.token ?? req.cookies[`X-TOKEN`];

    try {
      const user = await User.findOne({
        where: {
          token,
        },
      });

      if (user) {
        user.token = null;
        await user.save();
      }

      res.clearCookie(`token`);
      res.status(200).json({
        success: true,
        message:
          "Logged out successfully. Please discard your token on the client side.",
        data: null,
      });
    } catch (error) {
      next(error);
    }
  }
}
module.exports = AuthController;
