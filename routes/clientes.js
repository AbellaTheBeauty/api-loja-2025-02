const express = require("express");
const router = express.Router();
const Cliente = require("../models/Cliente");
router.post("/", async (req, res) => res.json(await Cliente.create(req.body)));
module.exports = router;