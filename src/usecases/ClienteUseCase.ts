import { Cliente } from "../domain/entities/Cliente";
import { ClienteRepository } from "../repositories/ClienteRepository";

export class ClienteUseCase {
    // Injeta a dependência do Repositório 
    constructor(private clienteRepository: ClienteRepository) {}

    /**
     * Cria um novo cliente após aplicar as regras de negócio.
     * @param nome Nome do cliente.
     * @param email E-mail do cliente (deve ser único, por exemplo).
     * @param telefone Telefone do cliente.
     * @returns O objeto Cliente criado com o ID gerado.
     */
    async createCliente(nome: string, email: string, telefone: string): Promise<Cliente> {
        
        const novoCliente = new Cliente(nome, email, telefone);
        
        const clienteCriado = await this.clienteRepository.create(novoCliente);
        
        return clienteCriado;
    }

    /**
     * Busca um cliente pelo seu ID único.
     * @param id ID do cliente.
     * @returns O objeto Cliente ou null se não for encontrado.
     */
    async getCliente(id: string): Promise<Cliente | null> {
        return this.clienteRepository.findById(id);
    }

    /**
     * Atualiza os dados de um cliente existente.
     * @param id ID do cliente a ser atualizado.
     * @param data Dados parciais (nome, email, telefone) para atualização.
     * @returns O objeto Cliente atualizado ou null se não for encontrado.
     */
    async updateCliente(id: string, data: Partial<Cliente>): Promise<Cliente | null> {
        // 💡 Regra de Negócio Exemplo: Você pode adicionar validações aqui antes de atualizar.
        return this.clienteRepository.update(id, data);
    }

    /**
     * Lista todos os clientes cadastrados.
     * @returns Uma lista de objetos Cliente.
     */
    async listClientes(): Promise<Cliente[]> {
        return this.clienteRepository.findAll();
    }
}
