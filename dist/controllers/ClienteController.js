"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClienteController = void 0;
class ClienteController {
    constructor(useCase) {
        this.useCase = useCase;
        this.create = async (req, res) => {
            const { nome, email, telefone } = req.body;
            const cliente = await this.useCase.createCliente(nome, email, telefone);
            res.json(cliente);
        };
        this.update = async (req, res) => {
            const { id } = req.params;
            const data = req.body;
            const updated = await this.useCase.updateCliente(id, data);
            res.json(updated);
        };
        this.getById = async (req, res) => {
            const { id } = req.params;
            const cliente = await this.useCase.getCliente(id);
            res.json(cliente);
        };
        this.list = async (req, res) => {
            const clientes = await this.useCase.listClientes();
            res.json(clientes);
        };
    }
}
exports.ClienteController = ClienteController;
