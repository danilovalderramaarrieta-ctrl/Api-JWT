const { Router } = require('express');
const Usuario = require('../models/User');
const { validationResult, check } = require('express-validator');
const bcrypt = require('bcryptjs');

const { validarJWT } = require('../middleware/validar-jwt');
const { validarRolAdmin } = require('../middleware/validar-rol-admin');

const router = Router();

// Nunca se devuelve la contraseña cifrada en las respuestas
const sinPassword = (usuario) => {
    const datos = usuario.toObject();
    delete datos.password;
    return datos;
};

// Crear el primer usuario no exige token (para poder crear el administrador inicial).
// Desde el segundo usuario, solo un administrador autenticado puede crear usuarios.
const permitirPrimerUsuarioOAdmin = async (req, res, next) => {
    try {
        const total = await Usuario.estimatedDocumentCount();
        if (total === 0) {
            return next();
        }
        return validarJWT(req, res, () => validarRolAdmin(req, res, next));
    } catch (error) {
        console.error(error);
        return res.status(500).send('Ocurrió un error');
    }
};

// Crear usuario
router.post('/', [
    permitirPrimerUsuarioOAdmin,
    check('nombre', 'invalid.nombre').not().isEmpty(),
    check('email', 'invalid.email').isEmail(),
    check('estado', 'invalid.estado').isIn(['Activo', 'Inactivo']),
    check('password', 'invalid.password').isLength({ min: 8 }),
    check('rol', 'invalid.rol').isIn(['Docente', 'Administrador']),
], async function (req, res) {

    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ mensaje: errors.array() });
        }

        const existeUsuario = await Usuario.findOne({ email: req.body.email });
        if (existeUsuario) {
            return res.status(400).send('Email ya existe');
        }

        let usuario = new Usuario();
        usuario.nombre = req.body.nombre;
        usuario.email = req.body.email;
        usuario.estado = req.body.estado;
        usuario.password = bcrypt.hashSync(req.body.password, bcrypt.genSaltSync());
        usuario.rol = req.body.rol;
        usuario.fechaCreacion = new Date();
        usuario.fechaActualizacion = new Date();

        usuario = await usuario.save();
        res.status(201).send(sinPassword(usuario));

    } catch (error) {
        console.error(error);
        res.status(500).send('Ocurrió un error al crear el usuario');
    }
});

// Listar usuarios (solo administradores)
router.get('/', [validarJWT, validarRolAdmin], async function (req, res) {

    try {
        const usuarios = await Usuario.find().select('-password');
        res.send(usuarios);
    } catch (error) {
        console.error(error);
        res.status(500).send('Ocurrió un error');
    }
});

// Actualizar usuario (solo administradores)
router.put('/:usuarioId', [
    validarJWT,
    validarRolAdmin,
    check('nombre', 'invalid.nombre').not().isEmpty(),
    check('email', 'invalid.email').isEmail(),
    check('estado', 'invalid.estado').isIn(['Activo', 'Inactivo']),
    check('rol', 'invalid.rol').isIn(['Docente', 'Administrador']),
    check('password', 'invalid.password').optional().isLength({ min: 8 }),
], async function (req, res) {

    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ mensaje: errors.array() });
        }

        let usuario = await Usuario.findById(req.params.usuarioId);
        if (!usuario) {
            return res.status(404).send('Usuario no existe');
        }

        const existeUsuario = await Usuario.findOne({ email: req.body.email, _id: { $ne: usuario._id } });
        if (existeUsuario) {
            return res.status(400).send('Email ya existe');
        }

        usuario.nombre = req.body.nombre;
        usuario.email = req.body.email;
        usuario.estado = req.body.estado;
        usuario.rol = req.body.rol;

        // Antes la contraseña se guardaba en texto plano al actualizar
        if (req.body.password) {
            usuario.password = bcrypt.hashSync(req.body.password, bcrypt.genSaltSync());
        }

        usuario.fechaActualizacion = new Date();
        usuario = await usuario.save();

        res.send(sinPassword(usuario));

    } catch (error) {
        console.error(error);
        res.status(500).send('Ocurrió un error al actualizar el usuario');
    }
});

module.exports = router;
