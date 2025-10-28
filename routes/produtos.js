const express = require("express");
const router = express.Router();
const Produto = require("../models/Produto");
const Categoria = require("../models/Categoria");
router.get("/", async (req, res) => res.json(await Produto.findAll({ include: Categoria })));
module.exports = router;