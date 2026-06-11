import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { apiRoutes } from "./routes";
import { errorMiddleware } from "./middleware/error.middleware";
import { requestLoggerMiddleware } from "./middleware/requestLogger.middleware";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan("dev"));
  app.use(requestLoggerMiddleware);

  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "notelyai-api"
    });
  });

  app.use("/api", apiRoutes);
  app.use(errorMiddleware);

  return app;
}