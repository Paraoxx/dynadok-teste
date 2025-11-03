"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cliente = void 0;
const BaseEntity_1 = require("./BaseEntity");
class Cliente extends BaseEntity_1.BaseEntity {
    constructor(nome, email, telefone) {
        super();
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
    }
}
exports.Cliente = Cliente;
