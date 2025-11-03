import { BaseEntity } from "./BaseEntity";

export class Cliente extends BaseEntity {
  nome: string;
  email: string;
  telefone: string;

  constructor(nome: string, email: string, telefone: string) {
    super();
    this.nome = nome;
    this.email = email;
    this.telefone = telefone;
  }
}
