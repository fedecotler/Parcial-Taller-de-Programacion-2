const UserService = require('../services/UserService');

class UserController {
    constructor() {
        this.userService = new UserService();
    }

    async createUser(req, res) {
        try {
            const user = await this.userService.createUser(req.body);
            res.status(201).json({
                message: 'Usuario creado exitosamente',
                user: user
            });
        } catch (error) {
            res.status(400).json({
                error: error.message
            });
        }
    }

    async getAllUsers(req, res) {
        try {
            const users = await this.userService.getAllUsers();
            res.status(200).json({
                total: users.length,
                users: users
            });
        } catch (error) {
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    }

    async getUsersByAgeRange(req, res) {
        try {
            const { range } = req.params;
            const result = await this.userService.getUsersByAgeRange(range);
            res.status(200).json(result);
        } catch (error) {
            res.status(400).json({
                error: error.message
            });
        }
    }

    async updateUser(req, res) {
        try {
            const { id } = req.params;
            const user = await this.userService.updateUser(id, req.body);
            res.status(200).json({
                message: 'Usuario actualizado exitosamente',
                user: user
            });
        } catch (error) {
            if (error.message === 'Usuario no encontrado') {
                res.status(404).json({
                    error: error.message
                });
            } else {
                res.status(400).json({
                    error: error.message
                });
            }
        }
    }
}

module.exports = UserController;

