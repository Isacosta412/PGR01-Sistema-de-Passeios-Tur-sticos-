import express from "express";
import banco from "./Banco.js";
import tipopasseio from "./controllers/TipoPasseioController.js";
import reserva from "./controllers/ReservaController.js";

try {
  await banco.authenticate();
  console.log("Connection has been established successfully.");
  await banco.sync({ force: true });
} catch (error) {
  console.error("Unable to connect to the database:", error);
}

const api = express();
api.use(express.json());

api.get("/teste", (request, response) => {
  response.send("Api funcionando");
});

// Rotas TipoPasseio
api.get("/tipopasseio", tipopasseio.listar);
api.get("/tipopasseio/:id", tipopasseio.selecionar);
api.delete("/tipopasseio/:id", tipopasseio.excluir);
api.post("/tipopasseio", tipopasseio.inserir);
api.put("/tipopasseio/:id", tipopasseio.alterar);

// Rotas Reserva
api.get("/reserva", reserva.listar);
api.get("/reserva/:id", reserva.selecionar);
api.delete("/reserva/:id", reserva.excluir);
api.post("/reserva", reserva.inserir);
api.put("/reserva/:id", reserva.alterar);

api.listen(3000, () => {
  console.log("Api rodando...");
});
