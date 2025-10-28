const { DataTypes } = require("sequelize");
const db = require("../config/database");
module.exports = db.define("clientes", {
  nome: DataTypes.STRING(100),
  altura: DataTypes.DOUBLE,
  nascim: DataTypes.DATE
});