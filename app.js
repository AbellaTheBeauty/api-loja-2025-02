const express = require("express");
const db = require("./config/database");
const app = express();

const Cidade = require("./models/Cidade");
const Categoria = require("./models/Categoria");
const Cliente = require("./models/Cliente");
const Produto = require("./models/Produto");
const Pedido = require("./models/Pedido");
const PedidoProduto = require("./models/PedidoProduto");

Cidade.hasMany(Cliente); Cliente.belongsTo(Cidade);
Categoria.hasMany(Produto); Produto.belongsTo(Categoria);
Cliente.hasMany(Pedido); Pedido.belongsTo(Cliente);
Pedido.belongsToMany(Produto, { through: PedidoProduto });
Produto.belongsToMany(Pedido, { through: PedidoProduto });

app.use(express.json());
app.use("/clients", require("./routes/clientes"));
app.use("/products", require("./routes/produtos"));
app.use("/orders", require("./routes/pedidos"));
app.use("/admin", require("./routes/admin"));

(async () => {
  await db.sync();
  if (await Categoria.count() === 0) await Categoria.create({ nome: "Geral" });
  if (await Produto.count() === 0) await Produto.create({ nome: "Fone", preco: 100, quantidade: 10, categoriaId: 1 });
  app.listen(3000, () => console.log("🚀 API rodando em http://localhost:3000"));
})();