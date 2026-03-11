const Company = require("../../../database/models").Company;
const Config = require("../../../database/models").config;
class CompanyController {
  static readAll(req, res, next) {
    Company.findAll({
      where: {
        isDeleted: false
      },
      include: [
        {
          model: Config,
          where: {
            isDeleted: false,
          },
        },
      ],
    })
      .then((Companys) => {
        res.status(200).json({
          status: 200,
          message: "Data fatched",
          data: Companys,
        });
      })
      .catch(next);
  }
}
module.exports = CompanyController;