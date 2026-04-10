import { Router } from "express";
import {
  userRegister,
  userLogin,
  userUpdate,
} from "../middlewares/validators/userValidators.js";
import { authMiddleware } from "../middlewares/auth.js";
import UserController from "../app/controller/UserController.js";
import SessionController from "../app/controller/SessionController.js";
import validate from "../middlewares/validate.js";

const routes = new Router();

routes.post("/users", validate(userRegister), UserController.store);
routes.post("/login", validate(userLogin), SessionController.store);

routes.use(authMiddleware);
routes.put("/users", validate(userUpdate), UserController.update);
routes.delete("/users", UserController.delete);
routes.get("/users/my-events", UserController.showSelfEvents);
export default routes;
