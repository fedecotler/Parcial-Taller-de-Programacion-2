const UserDAO = require('../daos/UserDAO');

class UserService {
    constructor() {
        this.userDAO = new UserDAO();
    }

    async createUser(userData) {
        const user = new (require('../models/User'))();
        
        const errors = this.validateUserData(userData);
        if (errors.length > 0) {
            throw new Error(`Datos inválidos: ${errors.join(', ')}`);
        }

        return await this.userDAO.create(userData);
    }

    async getAllUsers() {
        return await this.userDAO.findAll();
    }

    async getUsersByAgeRange(range) {
        return await this.userDAO.findByAgeRange(range);
    }

    async updateUser(id, userData) {
        const existingUser = await this.userDAO.findById(id);
        if (!existingUser) {
            throw new Error('Usuario no encontrado');
        }

        const errors = this.validateUserData(userData, true);
        if (errors.length > 0) {
            throw new Error(`Datos inválidos: ${errors.join(', ')}`);
        }

        return await this.userDAO.update(id, userData);
    }

    validateUserData(userData, isUpdate = false) {
        const errors = [];

        if (!isUpdate || userData.name !== undefined) {
            if (!userData.name || userData.name.trim() === '') {
                errors.push('El nombre es requerido');
            }
        }

        if (!isUpdate || userData.email !== undefined) {
            if (!userData.email || userData.email.trim() === '') {
                errors.push('El email es requerido');
            } else if (!userData.email.includes('@')) {
                errors.push('El email debe tener un formato válido');
            }
        }

        if (!isUpdate || userData.age !== undefined) {
            if (userData.age === undefined || userData.age === null) {
                errors.push('La edad es requerida');
            } else if (userData.age < 0 || userData.age > 120) {
                errors.push('La edad debe ser un número entre 0 y 120');
            }
        }

        return errors;
    }
}

module.exports = UserService;

