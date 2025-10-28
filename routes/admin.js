const express = require("express");
const router = express.Router();
const Produto = require("../models/Produto");

router.use((req, res, next) => {
  if (req.headers["x-admin-token"] !== "123")
    return res.status(401).json({ erro: "Token inválido" });
  next();
});

router.post("/produtos", async (req, res) => res.json(await Produto.create(req.body)));
router.put("/produtos/:id", async (req, res) => {
  const p = await Produto.findByPk(req.params.id);
  if (!p) return res.status(404).json({ erro: "Produto não encontrado" });
  await p.update(req.body);
  res.json(p);
});
router.delete("/produtos/:id", async (req, res) => {
  const p = await Produto.findByPk(req.params.id);
  if (!p) return res.status(404).json({ erro: "Produto não encontrado" });
  await p.destroy();
  res.json({ msg: "Excluído com sucesso" });
});
module.exports = router;