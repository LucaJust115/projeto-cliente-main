const express = require("express");
const clienteRoutes = require("./clienteController");

const app = express();
app.use(express.json());
app.use(clienteRoutes);

const PORT = 3000;
if (require.main === module) { 
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
}

module.exports = app;
