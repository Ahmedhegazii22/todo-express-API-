import express from "express";
import { todoController } from "../controller/todo.controller.js";
import checkToken from "../middleware/checkToken.js";

const router = express.Router();

router.get("/", checkToken, async (req, res, next) => {
  try {
    const todos = await todoController.getTodos();
    res.json({ message: "list of todos", todos });
  } catch (err) { next(err); }
});

router.get("/:id", checkToken, async (req, res, next) => {
  try {
    const todo = await todoController.getTodoById(req.params.id);
    res.json({ message: "todo data", todo });
  } catch (err) { next(err); }
});

router.post("/", checkToken, async (req, res, next) => {
  try {
    const newTodo = await todoController.createTodo({ ...req.body, userId: req.user.id });
    res.json({ message: "todo created", todo: newTodo });
  } catch (err) { next(err); }
});

router.put("/:id", checkToken, async (req, res, next) => {
  try {
    const updated = await todoController.updateTodo(req.params.id, req.body);
    res.json({ message: "todo updated", todo: updated });
  } catch (err) { next(err); }
});

router.delete("/:id", checkToken, async (req, res, next) => {
  try {
    const deleted = await todoController.deleteTodo(req.params.id);
    res.json({ message: "todo deleted", todo: deleted });
  } catch (err) { next(err); }
});

export { router as todoRouter };
