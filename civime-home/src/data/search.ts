import type { Engineer, Project } from "./catalog";

// Keep the same keyword rules in the header, hero and directory pages.
export function catalogSearch(query: string) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);

  function matches(text: string) {
    const value = text.toLowerCase();
    return words.every((word) => value.includes(word));
  }

  function matchesProject(project: Project) {
    const { title, category, location, type, meta, detail, requirements } = project;
    return matches([title, category, location, type, meta, detail, ...requirements].join(" "));
  }

  function matchesEngineer(engineer: Engineer) {
    const { name, role, location, skills, detail } = engineer;
    return matches([name, role, location, ...skills, detail].join(" "));
  }

  function rank(project: Project) {
    const title = (project.title + " " + project.category).toLowerCase();
    return words.filter((word) => title.includes(word)).length;
  }

  return { matchesProject, matchesEngineer, rank };
}
