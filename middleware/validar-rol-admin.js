const validarRolAdmin = (req, res, next) => {

    // Antes decía "=!" (asignación), lo que dejaba pasar a cualquier usuario.
    if (!req.payload || req.payload.rol !== 'Administrador') {
        return res.status(403).json({
            mensaje: 'Acceso solo para administradores'
        });
    }

    next();
};

module.exports = {
    validarRolAdmin
};
