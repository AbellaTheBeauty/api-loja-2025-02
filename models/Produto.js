const { DataTypes } = require("sequelize");
const db = require("../config/database");
module.exports = db.define("produtos", {
  nome: DataTypes.STRING(100),
  preco: DataTypes.DOUBLE,
  quantidade: DataTypes.DOUBLE
});