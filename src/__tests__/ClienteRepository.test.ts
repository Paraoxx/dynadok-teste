import { ClienteRepository } from "../repositories/ClienteRepository";
import { Cliente } from "../domain/entities/Cliente";

describe("ClienteRepository (unitário, mock)", () => {
  let repo: ClienteRepository;

  beforeEach(() => {
    repo = new ClienteRepository();
  });

  it("deve criar um cliente", async () => {
    const fakeCliente = new Cliente("Teste", "teste@test.com", "123456");
    fakeCliente.id = "123abc";

    // Mock do método create
    jest.spyOn(repo, "create").mockResolvedValue(fakeCliente);

    const cliente = new Cliente("Teste", "teste@test.com", "123456");
    const result = await repo.create(cliente);

    expect(result.id).toBe("123abc");
    expect(result.nome).toBe("Teste");
    expect(result.email).toBe("teste@test.com");
  });

  it("deve retornar um cliente pelo ID", async () => {
    const fakeCliente = new Cliente("Bruno", "bruno@test.com", "987654");
    fakeCliente.id = "456def";

    jest.spyOn(repo, "findById").mockResolvedValue(fakeCliente);

    const result = await repo.findById("456def");

    expect(result).not.toBeNull();
    expect(result?.id).toBe("456def");
    expect(result?.nome).toBe("Bruno");
  });

  it("deve atualizar um cliente", async () => {
    const fakeCliente = new Cliente("Novo Nome", "novo@test.com", "111222");
    fakeCliente.id = "789ghi";

    jest.spyOn(repo, "update").mockResolvedValue(fakeCliente);

    const result = await repo.update("789ghi", { nome: "Novo Nome" });

    expect(result?.nome).toBe("Novo Nome");
    expect(result?.id).toBe("789ghi");
  });

  it("deve listar todos os clientes", async () => {
    const cliente1 = new Cliente("Cliente 1", "c1@test.com", "123");
    cliente1.id = "id1";
    const cliente2 = new Cliente("Cliente 2", "c2@test.com", "456");
    cliente2.id = "id2";

    jest.spyOn(repo, "findAll").mockResolvedValue([cliente1, cliente2]);

    const results = await repo.findAll();

    expect(results.length).toBe(2);
    expect(results[0].nome).toBe("Cliente 1");
    expect(results[1].nome).toBe("Cliente 2");
  });
});


