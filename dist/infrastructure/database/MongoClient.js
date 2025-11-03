"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectMongo = exports.db = void 0;
const mongodb_1 = require("mongodb");
const client = new mongodb_1.MongoClient("mongodb://mongo:27017");
exports.db = client.db("clientes_db");
const connectMongo = async () => {
    await client.connect();
    console.log("MongoDB conectado!");
};
exports.connectMongo = connectMongo;
