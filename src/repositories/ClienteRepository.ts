import { BaseRepository } from "../domain/repositories/BaseRepository";
import { Cliente } from "../domain/entities/Cliente";
import { db } from "../infrastructure/database/MongoClient";
import { ObjectId } from "mongodb";

export class ClienteRepository extends BaseRepository<Cliente> {
  private collection = db.collection("clientes");

  async create(cliente: Cliente): Promise<Cliente> {
    const result = await this.collection.insertOne(cliente);
    cliente.id = result.insertedId.toHexString();
    return cliente;
  }

  async update(id: string, data: Partial<Cliente>): Promise<Cliente | null> {
    if (!ObjectId.isValid(id)) {
      console.error("❌ ID inválido ao tentar atualizar:", id);
      return null;
    }

    const _id = new ObjectId(id);
    await this.collection.updateOne({ _id }, { $set: data });
    return this.findById(id);
  }

  async findById(id: string): Promise<Cliente | null> {
    if (!ObjectId.isValid(id)) {
      console.error("❌ ID inválido ao buscar cliente:", id);
      return null;
    }

    const _id = new ObjectId(id);
    const result = await this.collection.findOne({ _id });

    if (!result) return null;

    const cliente = new Cliente(result.nome, result.email, result.telefone);
    cliente.id = result._id.toHexString();
    cliente.createdAt = result.createdAt;
    cliente.updatedAt = result.updatedAt;
    return cliente;
  }

  async findAll(): Promise<Cliente[]> {
    const results = await this.collection.find().toArray();

    return results.map((r) => {
      const cliente = new Cliente(r.nome, r.email, r.telefone);
      cliente.id = r._id.toHexString();
      cliente.createdAt = r.createdAt;
      cliente.updatedAt = r.updatedAt;
      return cliente;
    });
  }
}

