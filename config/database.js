const { Sequelize } = require("sequelize");
const db = new Sequelize({
  dialect: "sqlite",
  storage: "bd_dsapi.db",
  logging: false
});
module.exports = db;