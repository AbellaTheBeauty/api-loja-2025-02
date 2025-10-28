const { DataTypes } = require("sequelize");
const db = require("../config/database");
module.exports = db.define("cidades", { nome: DataTypes.STRING(50) });