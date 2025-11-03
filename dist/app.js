"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const ClienteRoutes_1 = __importDefault(require("./routes/ClienteRoutes"));
const MongoClient_1 = require("./infrastructure/database/MongoClient");
const Consumer_1 = require("./infrastructure/messaging/Consumer");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/clientes", ClienteRoutes_1.default);
const PORT = 3000;
(0, MongoClient_1.connectMongo)().then(() => {
    (0, Consumer_1.startConsumer)("clientes");
    app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
});
