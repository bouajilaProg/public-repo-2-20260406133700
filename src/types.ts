export type Role = "hunter" | "student";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  studentProfileId?: string;
};

export type MockUser = AuthUser & {
  password: string;
};

export type SkillGroups = {
  tech: string[];
  programmingLanguages: string[];
  softSkills: string[];
};

export type ExperienceEntry = {
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
};

export type ProjectEntry = {
  name: string;
  role: string;
  techStack: string[];
  link: string;
  description: string;
};

export type Student = {
  id: string;
  fullName: string;
  headline: string;
  location: string;
  description: string;
  spokenLanguages: string[];
  skills: SkillGroups;
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  totalExperienceYears: number;
};

export type StudentCreateInput = Omit<Student, "id" | "totalExperienceYears">;
export type StudentUpdateInput = Partial<StudentCreateInput>;
