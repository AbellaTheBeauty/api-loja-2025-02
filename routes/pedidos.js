const express = require("express");
const router = express.Router();
const db = require("../config/database");
const Pedido = require("../models/Pedido");
const PedidoProduto = require("../models/PedidoProduto");
const Produto = require("../models/Produto");

router.post("/", async (req, res) => {
  const { cliente_id, endereco, itens } = req.body;
  const t = await db.transaction();
  try {
    const pedido = await Pedido.create({ cliente_id, endereco, horario: new Date() }, { transaction: t });
    for (const i of itens) {
      const p = await Produto.findByPk(i.produto_id, { transaction: t });
      if (!p || p.quantidade < i.quantidade) throw new Error("Produto inválido ou estoque insuficiente");
      await PedidoProduto.create({ pedido_id: pedido.id, produto_id: p.id, preco: p.preco, quantidade: i.quantidade }, { transaction: t });
      await p.update({ quantidade: p.quantidade - i.quantidade }, { transaction: t });
    }
    await t.commit();
    res.json(await Pedido.findByPk(pedido.id, { include: Produto }));
  } catch (e) {
    await t.rollback();
    res.status(400).json({ erro: e.message });
  }
});

router.get("/", async (req, res) => res.json(await Pedido.findAll({ include: Produto })));
module.exports = router;