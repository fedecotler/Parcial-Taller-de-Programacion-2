const express = require('express');
const UserController = require('../controllers/UserController');
const { validateUserData, validateParams, validateAgeRange } = require('../middleware/validation');

const router = express.Router();
const userController = new UserController();

router.post('/', validateUserData, userController.createUser.bind(userController));

router.get('/', userController.getAllUsers.bind(userController));

router.get('/age/:range', validateAgeRange, userController.getUsersByAgeRange.bind(userController));

router.put('/:id', validateParams, validateUserData, userController.updateUser.bind(userController));

module.exports = router;

