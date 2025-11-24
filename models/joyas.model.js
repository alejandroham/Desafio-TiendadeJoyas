import pool from "../database/connection.js";
import format from "pg-format";

const obtenerJoyasModel = async ({
    limits = 10,
    page = 1,
    order_by = "id_ASC",
    categoria,
    metal,
    stock,
    precio_min,
    precio_max
}) => {

    //Preparación de filtros dinámicos
    let filtros = [];
    const values = [];

    const agregarFiltro = (campo, comparador, valor) => {
        values.push(valor);
        filtros.push(`${campo} ${comparador} $${values.length}`);
    };

    if (categoria) agregarFiltro("categoria", "ILIKE", `%${categoria}%`);
    if (metal) agregarFiltro("metal", "ILIKE", `%${metal}%`);
    if (stock) agregarFiltro("stock", ">=", stock);
    if (precio_min) agregarFiltro("precio", ">=", precio_min);
    if (precio_max) agregarFiltro("precio", "<=", precio_max);

    //Construcción del WHERE
    let consultaBase = "SELECT * FROM inventario";

    if (filtros.length > 0) {
        consultaBase += " WHERE " + filtros.join(" AND ");
    }

    //Ordenamiento seguro
    const [campoOrden, direccionOrden] = order_by.split("_");

    const consultaOrdenada = format(
        `${consultaBase} ORDER BY %I %s LIMIT %L OFFSET %L`,
        campoOrden,
        direccionOrden.toUpperCase() === "DESC" ? "DESC" : "ASC",
        limits,
        (page - 1) * limits
    );

    //Ejecutar consulta
    const { rows } = await pool.query(consultaOrdenada, values);

    return rows;
};

export default { obtenerJoyasModel };
