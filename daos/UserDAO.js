const User = require('../models/User');

class UserDAO {
    constructor() {
        this.users = [];
        this.nextId = 1;
    }

    async create(userData) {
        const user = new User(this.nextId, userData.name, userData.email, userData.age);
        this.users.push(user);
        this.nextId++;
        return user;
    }

    async findAll() {
        return this.users;
    }

    async findById(id) {
        return this.users.find(user => user.id === parseInt(id));
    }

    async findByAgeRange(range) {
        const validRanges = ['young', 'adult', 'senior'];
        if (!validRanges.includes(range)) {
            throw new Error('Rango de edad inválido. Use: young, adult, senior');
        }

        const filteredUsers = this.users.filter(user => user.getAgeRange() === range);
        return {
            total: filteredUsers.length,
            data: filteredUsers
        };
    }

    async update(id, userData) {
        const userIndex = this.users.findIndex(user => user.id === parseInt(id));
        if (userIndex === -1) {
            return null;
        }

        const user = this.users[userIndex];
        user.name = userData.name || user.name;
        user.email = userData.email || user.email;
        user.age = userData.age !== undefined ? userData.age : user.age;

        this.users[userIndex] = user;
        return user;
    }

    async delete(id) {
        const userIndex = this.users.findIndex(user => user.id === parseInt(id));
        if (userIndex === -1) {
            return false;
        }

        this.users.splice(userIndex, 1);
        return true;
    }
}

module.exports = UserDAO;

