import express, { type ErrorRequestHandler, type Express } from "express";
import { rateLimit } from "express-rate-limit";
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
// Trust only Render's nearest ingress. Local requests use the socket address.
if (process.env.RENDER === "true") app.set("trust proxy", 1);
app.set("query parser", "simple");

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

function counterLimit(limit: number) {
  return rateLimit({
    windowMs: 60_000,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { error: "Too many requests. Try again in a minute." },
  });
}

// Bound database work before parsing bodies. Keep health checks independent.
app.use(["/api/likes", "/api/visitors"], counterLimit(120));
app.post("/api/likes", counterLimit(20), express.json({ limit: "8kb" }));
app.post("/api/visitors/hit", counterLimit(30), express.json({ limit: "8kb" }));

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
