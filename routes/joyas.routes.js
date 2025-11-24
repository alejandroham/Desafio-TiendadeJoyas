// routes/joyas.routes.js
import { Router } from "express";
import { obtenerJoyasController } from "../controller/joyas.controller.js";
import { obtenerJoyashateoas } from "../controller/joyashateoas.controller.js";

const router = Router();

router.get("/", obtenerJoyashateoas); // ruta hateoas
router.get("/filtros", obtenerJoyasController); // Ruta con filtros
export default router;
