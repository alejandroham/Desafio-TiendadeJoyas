// index.js
import express from "express";
import joyasRoutes from "./routes/joyas.routes.js";
import { reporter } from "./middlewares/reporte.js";

const app = express();

app.use(express.json());
app.use(reporter);   // <-- genera reporte en cada petición

// RUTAS
app.use("/joyas", joyasRoutes);

app.get("*", (req, res) => {
res.status(404).send("Esta ruta no existe")
})


app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});
