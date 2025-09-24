import express from "express";
import multer from "multer";
import { userController } from "../controller/user.controller.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/", async (req, res, next) => {
  try {
    const users = await userController.getUsers();
    res.json({ message: "list of users", users });
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const user = await userController.getUserById(req.params.id);
    res.json({ message: "user data", ...user });
  } catch (err) { next(err); }
});

router.post("/", upload.single("avatar"), async (req, res, next) => {
  try {
    const newUser = await userController.createUser(req.body, req.file?.path);
    res.json({ message: "user created", user: newUser });
  } catch (err) { next(err); }
});

router.post("/login", async (req, res, next) => {
  try {
    const result = await userController.login(req.body);
    res.json({ message: "login success", ...result });
  } catch (err) { next(err); }
});

export { router as userRouter };
