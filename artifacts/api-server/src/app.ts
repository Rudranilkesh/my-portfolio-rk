import express, { type ErrorRequestHandler, type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { sendHealth } from "./routes/health";
import { logger } from "./lib/logger";

const app: Express = express();
const frontendOrigin = new URL(
  process.env.FRONTEND_URL || "https://rudranildev.vercel.app",
).origin;

app.disable("x-powered-by");

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use((_req, res, next) => {
  res.set({
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  next();
});
app.use(cors({ origin: frontendOrigin, methods: ["GET", "POST", "OPTIONS"] }));
app.use(express.json({ limit: "8kb" }));
app.use(express.urlencoded({ extended: false, limit: "8kb" }));

app.get("/", sendHealth);
app.use("/api", router);

const handleError: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error.status === 413) {
    res.status(413).json({ error: "Request body is too large" });
  } else if (error.status === 400) {
    res.status(400).json({ error: "Invalid request body" });
  } else {
    logger.error({ type: error.name }, "Unhandled API error");
    res.status(500).json({ error: "Internal server error" });
  }
};
app.use(handleError);

export default app;
