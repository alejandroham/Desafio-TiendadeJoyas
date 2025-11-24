import joyasModel from "../models/joyas.model.js";

//Función HATEOAs
const prepararHATEOAS = (joyas) => {
    const results = joyas.map((j) => {
        return {
            name: j.nombre,
            href: `/joyas/${j.id}`
        };
    });

    return {
        stock: joyas.reduce((acc, j) => acc + j.stock, 0),
        totalJoyas: joyas.length,
        results
    };
};

export const obtenerJoyashateoas = async (req, res) => {
    try {
        // 1. Obtener parámetros desde la query string
        const {
             limits,
            page,
            order_by,
            categoria,
            metal,
            stock,
            precio_min,
            precio_max
        } = req.query;

        // 2. Normalizar parámetros
       const filtros = {
             limits: Number( limits) || 10,
            page: Number(page) || 1,
            order_by: order_by || "id_ASC",
            categoria: categoria || null,
            metal: metal || null,
            stock: stock || null,
            precio_min: precio_min ? Number(precio_min) : null,
            precio_max: precio_max ? Number(precio_max) : null
        };


        // 3. Consultar datos al modelo
        const joyas = await joyasModel.obtenerJoyasModel(filtros);

        // 4. Generar estructura HATEOAS
        const hateoas = prepararHATEOAS(joyas);

        // 5. Responder al cliente
        return res.status(200).json({
        /*    page: filtros.page,
             limits: filtros. limits,
            order_by: filtros.order_by,*/
            ...hateoas
        });

    } catch (error) {
        console.error("Error obtenerJoyasController:", error);
        return res.status(500).json({
            message: "Error interno del servidor.",
            detail: error.message
        });
    }
};
