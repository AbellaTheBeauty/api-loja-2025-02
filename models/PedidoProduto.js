const { DataTypes } = require("sequelize");
const db = require("../config/database");
module.exports = db.define("pedidos_produtos", {
  preco: DataTypes.DOUBLE,
  quantidade: DataTypes.DOUBLE
});