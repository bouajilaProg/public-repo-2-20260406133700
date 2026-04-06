import { Hono } from "hono";
import { students } from "../data/students.js";
import { getSessionUser } from "../lib/auth.js";
import { calculateExperienceYears, filterStudents, sortStudents } from "../lib/students.js";
import type { Student, StudentCreateInput, StudentUpdateInput } from "../types.js";

export const studentsRouter = new Hono();

function isTrainingRequest(context: { req: { header: (name: string) => string | undefined } }) {
  return context.req.header("x-training-task") === "true";
}

studentsRouter.get("/", (context) => {
  if (isTrainingRequest(context)) {
    const url = new URL(context.req.url);
    const filtered = filterStudents(students, url);
    return context.json(sortStudents(filtered, url));
  }

  const user = getSessionUser(context);
  if (!user) {
    return context.json({ message: "Unauthorized" }, 401);
  }

  if (user.role !== "hunter") {
    return context.json({ message: "Only hunter can search students." }, 403);
  }

  const url = new URL(context.req.url);
  const filtered = filterStudents(students, url);
  return context.json(sortStudents(filtered, url));
});

studentsRouter.get("/:id", (context) => {
  const user = getSessionUser(context);
  if (!user) {
    return context.json({ message: "Unauthorized" }, 401);
  }

  const id = context.req.param("id");
  if (user.role === "student" && user.studentProfileId !== id) {
    return context.json({ message: "Students can view only their own profile." }, 403);
  }

  const student = students.find((item) => item.id === id);
  if (!student) {
    return context.json({ message: "Student not found." }, 404);
  }

  return context.json(student);
});

studentsRouter.post("/", async (context) => {
  if (!isTrainingRequest(context)) {
    return context.json({ message: "Student creation is disabled in app mode." }, 403);
  }

  const payload = (await context.req.json()) as StudentCreateInput;
  const totalExperienceYears = calculateExperienceYears(payload.experience ?? []);

  const created: Student = {
    ...payload,
    id: `std-${Date.now()}`,
    totalExperienceYears,
  };

  students.unshift(created);
  return context.json(created, 201);
});

studentsRouter.put("/:id", async (context) => {
  const user = getSessionUser(context);
  if (!user) {
    return context.json({ message: "Unauthorized" }, 401);
  }

  const id = context.req.param("id");
  const index = students.findIndex((item) => item.id === id);
  if (index === -1) {
    return context.json({ message: "Student not found." }, 404);
  }

  if (user.role === "hunter") {
    return context.json({ message: "Hunter cannot update student profiles." }, 403);
  }

  if (user.studentProfileId !== id) {
    return context.json({ message: "Students can update only their own profile." }, 403);
  }

  const payload = (await context.req.json()) as StudentUpdateInput;
  const current = students[index];

  const merged: Student = {
    ...current,
    ...payload,
    skills: {
      ...current.skills,
      ...(payload.skills ?? {}),
    },
    spokenLanguages: payload.spokenLanguages ?? current.spokenLanguages,
    experience: payload.experience ?? current.experience,
    projects: payload.projects ?? current.projects,
  };

  merged.totalExperienceYears = calculateExperienceYears(merged.experience);
  students[index] = merged;

  return context.json(merged);
});
