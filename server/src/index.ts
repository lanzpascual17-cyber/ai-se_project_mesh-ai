import "dotenv/config";


import express from "express";
import mongoose from "mongoose";

import { router } from "./routes/index.js";
import { logger } from "./utils/logger.js";
import { logger as requestLogger } from "./middleware/logger.js";
import { errorHandler, notFoundHandler } from "./middleware/error.js";

const unusedVariable = "Testing CI failure";

const app = express();
app.set('trust proxy', 1);

app.use(express.json());
app.use(requestLogger);
const port = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
  });
});


app.use(router);
app.use(notFoundHandler);
app.use(errorHandler);

mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => {
    logger.info("MongoDB connected");
    app.listen(port, () => logger.info(`Server running on port ${port}`));
  })
  .catch((err) => {
    logger.error("Connection error", {
      stack: err.stack
    });
  });