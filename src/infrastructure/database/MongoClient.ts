import { MongoClient } from "mongodb";

const client = new MongoClient("mongodb://mongo:27017");
export const db = client.db("clientes_db");

export const connectMongo = async () => {
  await client.connect();
  console.log("MongoDB conectado!");
};
