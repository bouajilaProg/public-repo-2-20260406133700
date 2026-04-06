import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { config } from "./config.js";
import { authRouter } from "./routes/auth.js";
import { studentsRouter } from "./routes/students.js";

const app = new Hono();

app.use(
  "*",
  cors({
    origin: config.frontendOrigin,
    allowMethods: ["GET", "POST", "PUT", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization", "x-training-task"],
  }),
);

app.get("/", (context) => {
  return context.json({
    service: "Talent Lab backend",
    status: "ok",
  });
});

app.route("/api/auth", authRouter);
app.route("/api/students", studentsRouter);

serve(
  {
    fetch: app.fetch,
    port: config.port,
  },
  () => {
    console.log(`Backend running at http://localhost:${config.port}`);
  },
);
