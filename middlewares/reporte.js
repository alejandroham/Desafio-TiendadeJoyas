import fs from "fs";
import path from "path";

export const reporter = (req, res, next) => {
    const inicio = Date.now();

    // Guardamos la referencia a la función original res.json  
    const originalJson = res.json;

    // Sobrescribimos res.json para capturar la respuesta
    res.json = function (data) {
        const tiempo = Date.now() - inicio;

        const reporte = {
            fecha: new Date().toISOString(),
            metodo: req.method,
            ruta: req.originalUrl,
            ip: req.ip,
            tiempo_respuesta_ms: tiempo,
            resultado: "OK"
        };
        // Escribimos el reporte en un archivo ubicado en la carpeta raíz del proyecto
        fs.appendFileSync(
            path.join(process.cwd(), "reportes.log"),
            JSON.stringify(reporte) + "\n"
        );

        return originalJson.call(this, data);
    };

    next();
};
