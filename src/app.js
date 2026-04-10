import express from "express";
import userRoutes from "./routes/userRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import cors from "cors";
import { globalErrorHandler } from "./middlewares/errorMiddlewares.js";
export const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use([userRoutes, eventRoutes]);
app.use(globalErrorHandler);
