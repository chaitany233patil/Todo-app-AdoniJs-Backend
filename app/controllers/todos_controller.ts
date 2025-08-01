import Todos from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

// eslint-disable-next-line @typescript-eslint/naming-convention
interface ITodo {
  id: number
  title: string
}

export default class TodosController {
  async getAllTodos() {
    const todos = await Todos.all()
    return todos
  }

  async viewTodos({ request }: HttpContext) {
    const id = request.param('id')
    if (!id) {
      return {
        message: `somthing went wrong`,
      }
    }
    const newTodo = await Todos.find(id)
    if (!newTodo) return { message: `Todo With Id ${id} Not Found!` }
    return {
      newTodo,
    }
  }

  async deleteTodos({ request }: HttpContext) {
    const id = request.param('id')
    const todo = await Todos.find(id)

    if (!todo) return { message: 'Todo With Id Does Not Exist' }

    await todo.delete()

    return {
      message: 'Todo Deleted!',
      todo,
    }
  }

  async editTodos({ request }: HttpContext) {
    const id = request.param('id')
    const newTodo = request.body()

    const todo = await Todos.find(id)
    if (!todo) return { message: 'Todo Not Found!' }

    todo.title = newTodo.title
    await todo.save()

    return {
      message: 'Todo Updated',
      newTodo,
    }
  }

  async addTodos({ request }: HttpContext) {
    const newTodo: ITodo = request.body()
    await Todos.create(newTodo)
    return {
      newTodo,
    }
  }
}
