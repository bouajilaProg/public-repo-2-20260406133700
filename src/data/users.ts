import type { MockUser } from "../types.js";

export const users: MockUser[] = [
  {
    id: "user-1",
    name: "Talent Hunter",
    email: "hunter@talentlab.dev",
    password: "hunter123",
    role: "hunter",
  },
  {
    id: "user-2",
    name: "Maya Student",
    email: "student@talentlab.dev",
    password: "student123",
    role: "student",
    studentProfileId: "std-1",
  },
];
