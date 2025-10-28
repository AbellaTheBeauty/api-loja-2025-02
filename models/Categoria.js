const { DataTypes } = require("sequelize");
const db = require("../config/database");
module.exports = db.define("categorias", { nome: DataTypes.STRING(100) });