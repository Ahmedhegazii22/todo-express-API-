import express from "express";
import mongoose from "mongoose";
import { userRouter } from "./router/user.routes.js";
import { todoRouter } from "./router/todo.routes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/todoApp")
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("DB connection failed", err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// logger middleware
app.use((req, res, next) => {
  console.log(`url: ${req.url}, method: ${req.method}`);
  next();
});

app.use("/users", userRouter);
app.use("/todos", todoRouter);

app.use((req, res) => {
  res
    .status(404)
    .json({ message: "url not exist", url: req.url, method: req.method });
});

app.use(errorHandler);

app.listen(8000, () => console.log("express server running on port 8000"));
