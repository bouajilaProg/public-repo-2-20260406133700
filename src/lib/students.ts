import type { ExperienceEntry, Student } from "../types.js";

export function calculateExperienceYears(entries: ExperienceEntry[]): number {
  const total = entries.reduce((sum, entry) => {
    const start = new Date(entry.startDate);
    const end = new Date(entry.endDate);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return sum;
    }

    const diff = end.getTime() - start.getTime();
    if (diff <= 0) {
      return sum;
    }

    return sum + diff / (365.25 * 24 * 60 * 60 * 1000);
  }, 0);

  return Math.round(total);
}

export function splitFilterValue(value: string | null): string[] {
  if (!value) {
    return [];
  }

  return value
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

function includesAny(values: string[], filters: string[]): boolean {
  if (filters.length === 0) {
    return true;
  }

  return filters.some((filter) => values.some((value) => value.toLowerCase().includes(filter)));
}

export function filterStudents(data: Student[], url: URL): Student[] {
  const q = (url.searchParams.get("q") ?? "").trim().toLowerCase();
  const tech = splitFilterValue(url.searchParams.get("tech"));
  const progLang = splitFilterValue(url.searchParams.get("progLang"));
  const softSkill = splitFilterValue(url.searchParams.get("softSkill"));
  const spokenLanguage = splitFilterValue(url.searchParams.get("spokenLanguage"));

  return data.filter((student) => {
    if (
      q &&
      ![student.fullName, student.headline, student.description].join(" ").toLowerCase().includes(q)
    ) {
      return false;
    }

    if (!includesAny(student.skills.tech, tech)) {
      return false;
    }
    if (!includesAny(student.skills.programmingLanguages, progLang)) {
      return false;
    }
    if (!includesAny(student.skills.softSkills, softSkill)) {
      return false;
    }
    if (!includesAny(student.spokenLanguages, spokenLanguage)) {
      return false;
    }

    return true;
  });
}

export function sortStudents(data: Student[], url: URL): Student[] {
  const sort = url.searchParams.get("sort");

  if (sort === "experience_asc") {
    return [...data].sort((a, b) => a.totalExperienceYears - b.totalExperienceYears);
  }

  if (sort === "experience_desc") {
    return [...data].sort((a, b) => b.totalExperienceYears - a.totalExperienceYears);
  }

  return data;
}
