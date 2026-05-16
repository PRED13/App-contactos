const express = require('express');
const router = express.Router();

const validarToken = require('../middleware/authMiddleware');

const {
    obtenerContactos,
    crearContacto,
    actualizarContacto,
    eliminarContacto
} = require('../controllers/contactosController');

router.get('/', validarToken, obtenerContactos);

router.post('/', validarToken, crearContacto);

router.put('/:id', validarToken, actualizarContacto);

router.delete('/:id', validarToken, eliminarContacto);

module.exports = router;