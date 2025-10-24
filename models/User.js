class User {
    constructor(id, name, email, age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.age = age;
    }

    getAgeRange() {
        if (this.age < 18) {
            return 'young';
        } else if (this.age >= 18 && this.age < 65) {
            return 'adult';
        } else {
            return 'senior';
        }
    }

    validate() {
        const errors = [];
        
        if (!this.name || this.name.trim() === '') {
            errors.push('El nombre es requerido');
        }
        
        if (!this.email || this.email.trim() === '') {
            errors.push('El email es requerido');
        } else if (!this.email.includes('@')) {
            errors.push('El email debe tener un formato válido');
        }
        
        if (!this.age || this.age < 0 || this.age > 120) {
            errors.push('La edad debe ser un número entre 0 y 120');
        }
        
        return errors;
    }
}

module.exports = User;

