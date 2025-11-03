import express from "express";
import ClienteRoutes from "./routes/ClienteRoutes";
import { connectMongo } from "./infrastructure/database/MongoClient";
import { startConsumer } from "./infrastructure/messaging/Consumer";

// 1. Inicializa a aplicação Express.
const app = express();
app.use(express.json());

// 2. Define o ponto de entrada das rotas de Cliente.

app.use("/clientes", ClienteRoutes);

// 3. Inicialização assíncrona
connectMongo().then(() => {

  // Inicializa o consumidor de mensagens Rabbitmq
  startConsumer("clientes");

    // Inicia o servidor http.
  app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
});
