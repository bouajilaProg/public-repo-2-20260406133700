import type { Student } from "../types.js";

export const students: Student[] = [
  {
    id: "std-1",
    fullName: "Maya Ben Ali",
    headline: "Frontend Developer",
    location: "Tunis",
    description: "Builds clean React interfaces and helps teams ship fast.",
    spokenLanguages: ["Arabic", "English", "French"],
    skills: {
      tech: ["React", "Tailwind", "Vite"],
      programmingLanguages: ["TypeScript", "JavaScript"],
      softSkills: ["Communication", "Teamwork"],
    },
    experience: [
      {
        role: "Frontend Intern",
        company: "Blue Labs",
        startDate: "2021-01-01",
        endDate: "2022-01-01",
        description: "Built reusable UI components.",
      },
      {
        role: "Frontend Engineer",
        company: "Blue Labs",
        startDate: "2022-02-01",
        endDate: "2025-02-01",
        description: "Owned dashboard features and mentoring juniors.",
      },
    ],
    projects: [
      {
        name: "Student Board",
        role: "Lead frontend",
        techStack: ["React", "TypeScript"],
        link: "https://example.com/student-board",
        description: "Track student applications with filters and analytics.",
      },
    ],
    totalExperienceYears: 4,
  },
  {
    id: "std-2",
    fullName: "Youssef Trabelsi",
    headline: "Backend Engineer",
    location: "Sfax",
    description: "Focuses on APIs, data quality, and testable services.",
    spokenLanguages: ["Arabic", "English"],
    skills: {
      tech: ["Node", "Express", "PostgreSQL"],
      programmingLanguages: ["TypeScript", "SQL"],
      softSkills: ["Problem solving", "Ownership"],
    },
    experience: [
      {
        role: "Junior Backend Developer",
        company: "Talent Hub",
        startDate: "2020-01-01",
        endDate: "2022-01-01",
        description: "Built REST APIs and monitoring tools.",
      },
      {
        role: "Backend Developer",
        company: "Talent Hub",
        startDate: "2022-01-01",
        endDate: "2026-01-01",
        description: "Led API versioning and migration work.",
      },
    ],
    projects: [
      {
        name: "Talent API",
        role: "Backend owner",
        techStack: ["Node", "PostgreSQL"],
        link: "https://example.com/talent-api",
        description: "REST API for student talent search.",
      },
    ],
    totalExperienceYears: 6,
  },
];
