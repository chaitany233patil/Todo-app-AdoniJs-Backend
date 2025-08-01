/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
const TodosController = () => import('#controllers/todos_controller')

router.get('/', async () => {
  return {
    message: 'Hello world',
  }
})

router.get('todos', [TodosController, 'getAllTodos'])

router.post('/todos', [TodosController, 'addTodos'])

router.get('todos/:id', [TodosController, 'viewTodos'])

router.put('/todos/:id', [TodosController, 'editTodos'])

router.delete('/todos/:id', [TodosController, 'deleteTodos'])
