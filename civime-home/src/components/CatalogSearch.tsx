import { catalogSearch } from "../data/search";
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import { projects, engineers } from "../data/catalog";
import { Icon } from "./Artwork";
import { circleButton } from "../styles/classes";

export function CatalogSearch({ initialQuery, onClose }: { initialQuery: string; onClose: () => void }) {
  const [query, setQuery] = useState(initialQuery);
  const dialog = useRef<HTMLDialogElement>(null);
  const { matchesProject, matchesEngineer } = catalogSearch(query);
  const results = [
    ...projects.filter(matchesProject).map((project) => ({
      title: project.title,
      path: `/projects/${project.id}`,
      group: "Illustrative project",
    })),
    ...engineers.filter(matchesEngineer).map((engineer) => ({
      title: `${engineer.name} · ${engineer.role}`,
      path: `/engineers/${engineer.id}`,
      group: "Sample profile",
    })),
  ];

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (!element.open) element.showModal();
    element.querySelector("input")?.focus();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="dialog-title"
      className="fixed inset-0 m-auto max-h-[86dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-3xl border border-[#eedbcd] bg-[#fffaf5] p-5 text-[#142020] shadow-xl backdrop:bg-[#132637]/65 sm:p-7"
      onClose={onClose}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="dialog-title" className="text-2xl font-extrabold">
          Search CIVIME
        </h2>
        <button
          type="button"
          aria-label="Close search"
          className={circleButton}
          onClick={() => dialog.current?.close()}
        >
          <Icon name="close" />
        </button>
      </div>
      <label htmlFor="site-search" className="text-sm font-bold">
        Search projects or engineers
      </label>
      <input
        id="site-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Try residential or structural"
        className="mt-1 min-h-11 w-full rounded-xl border border-[#a88f7c] bg-white px-3 text-sm"
      />
      <p className="mt-3 text-sm" role="status">
        {results.length
          ? `${results.length} sample ${results.length === 1 ? "result" : "results"}`
          : "No matches found. Try a different term."}
      </p>
      <ul className="mt-2 divide-y divide-[#e9d9c9]">
        {results.map((r) => (
          <li key={r.path}>
            <Link
              to={r.path}
              onClick={() => dialog.current?.close()}
              className="flex min-h-11 items-center justify-between gap-3 py-2 text-sm font-bold hover:underline"
            >
              <span>
                {r.title}
                <span className="block text-sm font-normal">{r.group}</span>
              </span>
              <Icon name="arrow" size={16} />
            </Link>
          </li>
        ))}
      </ul>
    </dialog>
  );
}
