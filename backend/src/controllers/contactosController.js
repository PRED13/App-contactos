const { sql } = require('../config/db');

const obtenerContactos = async (req, res) => {

    try {

        const usuario_id = req.usuario.id;

        const resultado = await sql.query`
            SELECT *
            FROM contactos
            WHERE usuario_id = ${usuario_id}
            ORDER BY id DESC
        `;

        res.json(resultado.recordset);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error obteniendo contactos'
        });
    }
};

const crearContacto = async (req, res) => {

    try {

        const usuario_id = req.usuario.id;

        const {
            nombre,
            telefono,
            email,
            empresa
        } = req.body;

        if (!nombre || !telefono) {
            return res.status(400).json({
                mensaje: 'Nombre y teléfono son obligatorios'
            });
        }

        await sql.query`
            INSERT INTO contactos(
                usuario_id,
                nombre,
                telefono,
                email,
                empresa
            )
            VALUES(
                ${usuario_id},
                ${nombre},
                ${telefono},
                ${email},
                ${empresa}
            )
        `;

        res.status(201).json({
            mensaje: 'Contacto creado correctamente'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error creando contacto'
        });
    }
};

const actualizarContacto = async (req, res) => {

    try {

        const usuario_id = req.usuario.id;

        const { id } = req.params;

        const {
            nombre,
            telefono,
            email,
            empresa
        } = req.body;

        await sql.query`
            UPDATE contactos
            SET
                nombre = ${nombre},
                telefono = ${telefono},
                email = ${email},
                empresa = ${empresa}
            WHERE id = ${id}
            AND usuario_id = ${usuario_id}
        `;

        res.json({
            mensaje: 'Contacto actualizado'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error actualizando contacto'
        });
    }
};

const eliminarContacto = async (req, res) => {

    try {

        const usuario_id = req.usuario.id;

        const { id } = req.params;

        await sql.query`
            DELETE FROM contactos
            WHERE id = ${id}
            AND usuario_id = ${usuario_id}
        `;

        res.json({
            mensaje: 'Contacto eliminado'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error eliminando contacto'
        });
    }
};

module.exports = {
    obtenerContactos,
    crearContacto,
    actualizarContacto,
    eliminarContacto
};