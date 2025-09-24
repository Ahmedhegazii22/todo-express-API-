import bcrypt from "bcrypt";
import { User } from "../schema/user.schema.js";
import { Todo } from "../schema/todo.schema.js";
import generateToken from "../utils/generateToken.js";

class UserController {
  async getUsers() {
    return await User.find();
  }

  async getUserById(id) {
    const user = await User.findById(id);
    if (!user) throw new Error("user not exist");
    const todos = await Todo.find({ userId: id });
    return { user, todos };
  }

  async createUser(data, filePath) {
    const exists = await User.findOne({ email: data.email });
    if (exists) throw new Error("user already exist");

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = await User.create({
      ...data,
      password: hashedPassword,
      avatar: filePath
    });
    return newUser;
  }

  async login(data) {
    const user = await User.findOne({ email: data.email });
    if (!user) throw new Error("Invalid email or password");

    const valid = await bcrypt.compare(data.password, user.password);
    if (!valid) throw new Error("Invalid email or password");

    const token = generateToken(user);
    return { user, token };
  }
}

export const userController = new UserController();
