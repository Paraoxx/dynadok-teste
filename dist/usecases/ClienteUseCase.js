"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClienteUseCase = void 0;
const Cliente_1 = require("../domain/entities/Cliente");
const RedisClient_1 = require("../infrastructure/cache/RedisClient");
const Producer_1 = require("../infrastructure/messaging/Producer");
class ClienteUseCase {
    constructor(repo) {
        this.repo = repo;
    }
    async createCliente(nome, email, telefone) {
        const cliente = new Cliente_1.Cliente(nome, email, telefone);
        const saved = await this.repo.create(cliente);
        await RedisClient_1.redisClient.set(`cliente:${saved.id}`, JSON.stringify(saved));
        await (0, Producer_1.sendMessage)("clientes", JSON.stringify(saved));
        return saved;
    }
    async updateCliente(id, data) {
        const updated = await this.repo.update(id, data);
        if (updated)
            await RedisClient_1.redisClient.set(`cliente:${id}`, JSON.stringify(updated));
        return updated;
    }
    async getCliente(id) {
        const cached = await RedisClient_1.redisClient.get(`cliente:${id}`);
        if (cached)
            return JSON.parse(cached);
        const cliente = await this.repo.findById(id);
        if (cliente)
            await RedisClient_1.redisClient.set(`cliente:${id}`, JSON.stringify(cliente));
        return cliente;
    }
    async listClientes() {
        return this.repo.findAll();
    }
}
exports.ClienteUseCase = ClienteUseCase;
