import { createApp } from "./app";
import { env } from "./config/env";
import { logger } from "./utils/logger";

const app = createApp();

app.listen(env.API_PORT, () => {
  logger.info(
    {
      port: env.API_PORT,
      nodeEnv: env.NODE_ENV
    },
    "NotelyAI API started"
  );
});