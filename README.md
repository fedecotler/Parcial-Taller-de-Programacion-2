# Federico Cotler
federicotler@gmail.com  
GitHub: [@fedecotler](https://github.com/fedecotler?tab=repositories)

## Parcial de Taller de Programación II

### Cómo ejecutar
```bash
npm install
npm start
```
Servidor: http://localhost:3000

### Funcionalidades

**1. Crear usuario (POST /users)**
- URL: `http://localhost:3000/users`
- Body: `{"name": "Juan Pérez", "email": "juanperez@example.com", "age": 28}`

**2. Ver todos los usuarios (GET /users)**
- URL: `http://localhost:3000/users`

**3. Filtrar por edad (GET /users/age/:range)**
- URL: `http://localhost:3000/users/age/adult`
- Rangos: young (<18), adult (18-64), senior (≥65)

**4. Actualizar usuario (PUT /users/:id)**
- URL: `http://localhost:3000/users/1`
- Body: `{"name": "Juan Carlos", "email": "juancarlos@example.com", "age": 29}`

**5. Middleware de validación**
- Valida datos requeridos (name, email, age)
- Formato de email válido
- Edad entre 0 y 120 años
- Parámetros de ruta válidos