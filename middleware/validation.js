const validateUserData = (req, res, next) => {
    const { name, email, age } = req.body;
    const errors = [];

    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            error: 'El cuerpo de la petición no puede estar vacío'
        });
    }

    if (!name || name.trim() === '') {
        errors.push('El nombre es requerido');
    }

    if (!email || email.trim() === '') {
        errors.push('El email es requerido');
    } else if (!email.includes('@') || !email.includes('.')) {
        errors.push('El email debe tener un formato válido');
    }

    if (age === undefined || age === null) {
        errors.push('La edad es requerida');
    } else if (typeof age !== 'number' || age < 0 || age > 120) {
        errors.push('La edad debe ser un número entre 0 y 120');
    }

    if (errors.length > 0) {
        return res.status(400).json({
            error: 'Datos inválidos',
            details: errors
        });
    }

    next();
};

const validateParams = (req, res, next) => {
    const { id } = req.params;
    
    if (id && isNaN(parseInt(id))) {
        return res.status(400).json({
            error: 'El ID debe ser un número válido'
        });
    }

    next();
};

const validateAgeRange = (req, res, next) => {
    const { range } = req.params;
    const validRanges = ['young', 'adult', 'senior'];

    if (!validRanges.includes(range)) {
        return res.status(400).json({
            error: 'Rango de edad inválido',
            validRanges: validRanges
        });
    }

    next();
};

module.exports = {
    validateUserData,
    validateParams,
    validateAgeRange
};

