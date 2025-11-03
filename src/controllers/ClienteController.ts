import { Request, Response } from "express";
import { ClienteUseCase } from "../usecases/ClienteUseCase";

// O Controller lida com a interface http, delegando toda a lógica de negócio para a UseCase.
export class ClienteController {
  constructor(private useCase: ClienteUseCase) {}

  create = async (req: Request, res: Response) => {
    const { nome, email, telefone } = req.body;
    const cliente = await this.useCase.createCliente(nome, email, telefone);
    res.json(cliente);
  };

  update = async (req: Request, res: Response) => {
    const { id } = req.params;
    const data = req.body;
    const updated = await this.useCase.updateCliente(id, data);
    res.json(updated);
  };

  getById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const cliente = await this.useCase.getCliente(id);
    res.json(cliente);
  };

  list = async (req: Request, res: Response) => {
    const clientes = await this.useCase.listClientes();
    res.json(clientes);
  };
}
