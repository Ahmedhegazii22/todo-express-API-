import { Todo } from "../schema/todo.schema.js";

class TodoController {
  async getTodos() {
    return await Todo.find().populate("userId", "userName email");
  }

  async getTodoById(id) {
    const todo = await Todo.findById(id).populate("userId", "userName email");
    if (!todo) throw new Error("tobic not found");
    return todo;
  }

  async createTodo(data) {
    const newTodo = await Todo.create(data);
    return newTodo;
  }

  async updateTodo(id, data) {
    const updated = await Todo.findByIdAndUpdate(id, data, { new: true });
    if (!updated) throw new Error("tobic not found");
    return updated;
  }

  async deleteTodo(id) {
    const deleted = await Todo.findByIdAndDelete(id);
    if (!deleted) throw new Error("tobic not found");
    return deleted;
  }
}

export const todoController = new TodoController();
