const jwt = require('jsonwebtoken');

// El secreto se lee de la variable de entorno JWT_SECRET (archivo .env).
const generarJWT = (usuario) => {

    // El token no debe llevar la contraseña (ni siquiera cifrada): cualquiera puede decodificarlo.
    const payload = {
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
        estado: usuario.estado
    };

    return jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: '1h'
    });
};

module.exports = {
    generarJWT
};
