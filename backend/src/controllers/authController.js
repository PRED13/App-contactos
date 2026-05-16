const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { sql } = require('../config/db');

const register = async (req, res) => {
    try {

        const {
            nombre,
            email,
            password
        } = req.body;

        if (!nombre || !email || !password) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        const verificarUsuario = await sql.query`
            SELECT * FROM usuarios
            WHERE email = ${email}
        `;

        if (verificarUsuario.recordset.length > 0) {
            return res.status(400).json({
                mensaje: 'El email ya está registrado'
            });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        await sql.query`
            INSERT INTO usuarios(nombre, email, password)
            VALUES(
                ${nombre},
                ${email},
                ${passwordHash}
            )
        `;

        res.status(201).json({
            mensaje: 'Usuario registrado correctamente'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error servidor'
        });
    }
};

const login = async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        const resultado = await sql.query`
            SELECT * FROM usuarios
            WHERE email = ${email}
        `;

        const usuario = resultado.recordset[0];

        if (!usuario) {
            return res.status(400).json({
                mensaje: 'Credenciales inválidas'
            });
        }

        const passwordValido = await bcrypt.compare(
            password,
            usuario.password
        );

        if (!passwordValido) {
            return res.status(400).json({
                mensaje: 'Credenciales inválidas'
            });
        }

        const token = jwt.sign(
            {
                id: usuario.id,
                email: usuario.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '8h'
            }
        );

        res.json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error servidor'
        });
    }
};

module.exports = {
    register,
    login
};