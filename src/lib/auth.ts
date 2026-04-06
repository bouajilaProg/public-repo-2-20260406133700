import type { Context } from "hono";
import { users } from "../data/users.js";
import type { AuthUser, MockUser } from "../types.js";

const sessions = new Map<string, string>();

function publicUser(user: MockUser): AuthUser {
  const { password: _password, ...rest } = user;
  return rest;
}

export function getPublicUser(userId: string): AuthUser | null {
  const user = users.find((item) => item.id === userId);
  return user ? publicUser(user) : null;
}

export function createSession(userId: string): string {
  const token = `token-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  sessions.set(token, userId);
  return token;
}

export function deleteSession(token: string) {
  sessions.delete(token);
}

export function parseToken(context: Context): string {
  const authHeader = context.req.header("authorization") ?? "";
  if (!authHeader.toLowerCase().startsWith("bearer ")) {
    return "";
  }

  return authHeader.slice(7).trim();
}

export function getSessionUser(context: Context): AuthUser | null {
  const token = parseToken(context);
  if (!token) {
    return null;
  }

  const userId = sessions.get(token);
  if (!userId) {
    return null;
  }

  return getPublicUser(userId);
}

export function findUserByCredentials(email: string, password: string): AuthUser | null {
  const user = users.find(
    (item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password,
  );

  return user ? publicUser(user) : null;
}
