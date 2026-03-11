const UserLog = require("../../../database/models").UserLog;
const User = require("../../../database/models").User;
class UserLogController {
  static readAll(req, res, next) {
    UserLog.findAll({
      include: [
        {
          model: User
        },
      ],
    })
      .then((userLogs) => {
        res.status(200).json({
          status: 200,
          message: "Data fatched",
          data: userLogs,
        });
      })
      .catch(next);
  }
}
module.exports = UserLogController;