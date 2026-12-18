import { createContext, useContext, useState, type ReactNode } from "react";
const ProjectSaves = createContext<{ favorites: string[]; toggle: (id: string) => void }>({
  favorites: [],
  toggle: () => {},
});
export const useProjectSaves = () => useContext(ProjectSaves);

export function ProjectSavesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  function toggle(id: string) {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }
  return <ProjectSaves.Provider value={{ favorites, toggle }}>{children}</ProjectSaves.Provider>;
}
