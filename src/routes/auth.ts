import { Hono } from "hono";
import {
  createSession,
  deleteSession,
  findUserByCredentials,
  getSessionUser,
  parseToken,
} from "../lib/auth.js";

export const authRouter = new Hono();

authRouter.post("/login", async (context) => {
  const payload = (await context.req.json()) as { email?: string; password?: string };

  if (!payload.email || !payload.password) {
    return context.json({ message: "Email and password are required." }, 400);
  }

  const user = findUserByCredentials(payload.email, payload.password);
  if (!user) {
    return context.json({ message: "Invalid email or password." }, 401);
  }

  const accessToken = createSession(user.id);
  return context.json({ accessToken, user });
});

authRouter.get("/me", (context) => {
  const user = getSessionUser(context);
  if (!user) {
    return context.json({ message: "Unauthorized" }, 401);
  }

  return context.json({ user });
});

authRouter.post("/logout", (context) => {
  const token = parseToken(context);
  if (token) {
    deleteSession(token);
  }

  return context.json({ success: true });
});
