import express from "express";
import cors from "cors";
import "express-async-errors";
import { env } from "./config";
import router from "./routes";
import { errorHandler } from "./middleware/error";

const app = express();
app.use(cors());
app.use(express.json());
app.get("/api/health", (_req: express.Request, res: express.Response) => res.json({ status: "ok" }));
app.use("/api", router);
app.use(errorHandler);

export default app;
