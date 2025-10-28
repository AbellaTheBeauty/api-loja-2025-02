const { DataTypes } = require("sequelize");
const db = require("../config/database");
module.exports = db.define("pedidos", {
  horario: DataTypes.DATE,
  endereco: DataTypes.STRING(200)
});