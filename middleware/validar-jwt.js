const jwt = require('jsonwebtoken');

const validarJWT = (req, res, next) => {
    let token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({
            mensaje: 'Error unauthorized'
        });
    }

    // Acepta tanto "<token>" como "Bearer <token>"
    if (token.startsWith('Bearer ')) {
        token = token.slice(7);
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.payload = payload;
        next();
    } catch (error) {
        return res.status(401).json({
            mensaje: 'Error unauthorized'
        });
    }
};

module.exports = {
    validarJWT
};
