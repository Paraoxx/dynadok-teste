import { Router } from "express";
import { ClienteController } from "../controllers/ClienteController";
import { ClienteUseCase } from "../usecases/ClienteUseCase";
import { ClienteRepository } from "../repositories/ClienteRepository";

const repo = new ClienteRepository();
const useCase = new ClienteUseCase(repo);
const controller = new ClienteController(useCase);

// Mapeamento das rotas para os métodos do controller.
const router = Router();
router.post("/", controller.create);
router.put("/:id", controller.update);
router.get("/:id", controller.getById);
router.get("/", controller.list);

export default router;
