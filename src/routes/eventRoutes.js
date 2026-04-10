import { Router } from "express";
import EventController from "../app/controller/EventController.js";

const routes = new Router();

routes.post("/events", EventController.store);
routes.get("/events", EventController.index);
routes.put("/events/:id", EventController.update);
routes.delete("/events/:id", EventController.delete);
routes.post("/events/subscribe/:id", EventController.subscribe);

export default routes;
