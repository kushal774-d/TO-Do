const express = require('express');
const routes = express.Router();
const { createTodo } = require('../controllers/createTodo');
const { deleteTodo } = require('../controllers/deleteTodo');  
const { getTodos } = require('../controllers/getTodo');
const { getTodosById } = require('../controllers/getTodo');
const { updateTodo } = require('../controllers/updateTodo');  

routes.post('/Create', createTodo);
routes.delete('/Delete/:id', deleteTodo);
routes.get('/Todos', getTodos);
routes.get('/Todos/:id', getTodosById);
routes.put('/Update/:id', updateTodo);
module.exports = routes;

