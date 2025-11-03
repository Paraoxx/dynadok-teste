"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClienteRepository = void 0;
const BaseRepository_1 = require("../domain/repositories/BaseRepository");
const Cliente_1 = require("../domain/entities/Cliente");
const MongoClient_1 = require("../infrastructure/database/MongoClient");
const mongodb_1 = require("mongodb");
class ClienteRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super(...arguments);
        this.collection = MongoClient_1.db.collection("clientes");
    }
    async create(cliente) {
        const result = await this.collection.insertOne(cliente);
        cliente.id = result.insertedId.toHexString();
        return cliente;
    }
    async update(id, data) {
        const _id = new mongodb_1.ObjectId(id);
        await this.collection.updateOne({ _id }, { $set: data });
        return this.findById(id); // retorna Cliente corretamente
    }
    async findById(id) {
        const _id = new mongodb_1.ObjectId(id);
        const result = await this.collection.findOne({ _id });
        if (!result)
            return null;
        // converte o objeto do MongoDB em instância de Cliente
        const cliente = new Cliente_1.Cliente(result.nome, result.email, result.telefone);
        cliente.id = result._id.toHexString();
        cliente.createdAt = result.createdAt;
        cliente.updatedAt = result.updatedAt;
        return cliente;
    }
    async findAll() {
        const results = await this.collection.find().toArray();
        return results.map((r) => {
            const cliente = new Cliente_1.Cliente(r.nome, r.email, r.telefone);
            cliente.id = r._id.toHexString();
            cliente.createdAt = r.createdAt;
            cliente.updatedAt = r.updatedAt;
            return cliente;
        });
    }
}
exports.ClienteRepository = ClienteRepository;
