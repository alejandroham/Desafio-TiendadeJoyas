import joyasModel from "../models/joyas.model.js";


export const obtenerJoyasController = async (req, res) => {
    try {
        // 1. Obtener parámetros desde la URL  
        const {
            limits,
            page,
            order_by,
            categoria,
            metal,
            precio_min,
            precio_max
        } = req.query;

        //   2. Preparar parámetros para el modelo  
        const filtros = {
            limits: Number(limits) || 10,
            page: Number(page) || 1,
            order_by: order_by || "id_ASC",
            categoria: categoria || null,
            metal: metal || null,
            precio_min: precio_min ? Number(precio_min) : null,
            precio_max: precio_max ? Number(precio_max) : null
        };

        //   3. Llamar al modelo  
        const inventario = await joyasModel.obtenerJoyasModel(filtros);

        //   4. Respuesta al cliente  
        return res.status(200).json({
            data: inventario
        });

    } catch (error) {
        console.error("Error en Controller:", error);

        return res.status(500).json({
            message: "Error interno del servidor.",
            detail: error.message
        });
    }
};

export const obtenerInventario = async (req, res) => {
    const inventario = await InventarioModel.findAll();

    return res.status(200).json({
        data: inventario
    });
};