import { catalogSearch } from "../data/search";
import { useState } from "react";
import { useSearchParams } from "react-router";
import { projects, engineers, categories, specialties, cities, budgets } from "../data/catalog";
import { Icon } from "../components/Artwork";
import {
  shell,
  surface,
  primaryButton,
  outlineButton,
  field,
  muted,
  label,
  sectionTitle,
  badge,
  glassPanel,
  studioBackdrop,
} from "../styles/classes";
import { Intro } from "../components/Headings";
import { ProjectCard, EngineerCard } from "../components/DirectoryCards";

function Select({
  name,
  value,
  onChange,
  options,
}: {
  name: string;
  value: string;
  onChange: (s: string) => void;
  options: string[];
}) {
  return (
    <label className={`grid min-w-0 gap-1.5 ${label}`}>
      {name}
      <select className={field} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
    </label>
  );
}

export function Directory({ people = false }: { people?: boolean }) {
  const [params, setParams] = useSearchParams();
  const [limit, setLimit] = useState(3);
  const all = "All";
  const query = params.get("q") ?? "";
  const location = params.get("location") ?? all;
  const category = params.get("category") ?? all;
  const type = params.get("type") ?? all;
  const budget = params.get("budget") ?? all;
  const sort = params.get("sort") ?? "Most relevant";
  function change(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (!value || value === all || (key === "sort" && value === "Most relevant")) next.delete(key);
    else next.set(key, value);
    setLimit(3);
    setParams(next, { replace: true, preventScrollReset: true });
  }
  function reset() {
    setLimit(3);
    setParams({}, { replace: true, preventScrollReset: true });
  }
  const { matchesProject, matchesEngineer, rank } = catalogSearch(query);
  const foundProjects = projects
    .filter(
      (project) =>
        matchesProject(project) &&
        (category === all || project.category === category) &&
        (location === all || project.location === location) &&
        (type === all || project.type === type) &&
        (budget === all || budgets[project.budget] === budget),
    )
    .sort((a, b) => (sort === "Newest" ? b.order - a.order : rank(b) - rank(a)));

  const foundEngineers = engineers.filter(
    (engineer) =>
      matchesEngineer(engineer) &&
      (category === all || engineer.role === category) &&
      (location === all || engineer.location === location),
  );
  const count = people ? foundEngineers.length : foundProjects.length;
  const visibleProjects = foundProjects.slice(0, limit);
  return (
    <div className={studioBackdrop}>
      <Intro
        composition={people ? "split" : "panorama"}
        tag={people ? "Professional directory" : "Project directory"}
        title={
          people ? "Find the Right Expertise for Your Project." : "Find Projects That Match Your Vision."
        }
        image={people ? "directory-blueprint-team" : "market-office"}
        imageAlt={people ? "A team in hard hats reviewing architectural blueprints" : undefined}
        imagePosition={people ? "object-[50%_65%]" : "object-[50%_58%]"}
        kicker={
          <span className={badge}>
            {people ? "Sample directory · No live profiles" : "Illustrative listings · No live tenders"}
          </span>
        }
      >
        <p>
          {people
            ? "Explore the roles that shape a build, from early site surveys to design and site supervision. Filter sample profiles to see how CIVIME could help you plan your team."
            : "Explore example briefs across construction, design and infrastructure. Compare project scopes and see what a well-prepared brief can tell you before the first conversation."}
        </p>
      </Intro>
      <section
        className={`${shell} ${people ? "relative z-10 -mt-3 pb-10 sm:-mt-5 sm:pb-14" : "relative z-10 -mt-8 pb-11 sm:-mt-11 sm:pb-14"}`}
        aria-label={people ? "Search and browse engineers" : "Search and browse projects"}
      >
        <div
          className={
            people
              ? `${glassPanel} filters filters--engineers grid p-4 sm:p-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-x-5 lg:px-8`
              : "filters filters--projects rounded-[22px] border border-white/90 bg-linen/95 p-4 backdrop-blur-[10px] sm:p-6 lg:px-8"
          }
        >
          <div
            className={`flex flex-wrap items-center justify-between gap-2 ${people ? "lg:col-span-2" : ""}`}
          >
            <h2 className={sectionTitle}>Refine your search</h2>
            {params.size > 0 && (
              <button
                onClick={reset}
                className="min-h-11 rounded-full px-3 text-sm font-bold text-copper transition-colors hover:bg-ivory hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
          <label className={`mt-4 block ${label}`}>
            {people ? "Name or specialization" : "Project name or keyword"}
            <span className="relative mt-1.5 block">
              <Icon name="search" size={19} className="pointer-events-none absolute top-3.5 left-3.5" />
              <input
                type="search"
                className={`${field} pl-11`}
                placeholder={
                  people ? "e.g. structural, surveyor, concrete" : "e.g. villa, interior, drainage"
                }
                value={query}
                onChange={(e) => change("q", e.target.value)}
              />
            </span>
          </label>
          <div
            key={people ? "people" : "project"}
            className={`mt-4 grid gap-3 sm:grid-cols-2 ${people ? "" : "border-t border-rule pt-4 lg:grid-cols-5"}`}
          >
            <Select
              name={people ? "Specialization" : "Category"}
              value={category}
              onChange={(s) => change("category", s)}
              options={[all, ...(people ? specialties : categories)]}
            />
            <Select
              name="Location"
              value={location}
              onChange={(s) => change("location", s)}
              options={[all, ...cities]}
            />
            {!people && (
              <>
                <Select
                  name="Project type"
                  value={type}
                  onChange={(s) => change("type", s)}
                  options={[all, ...new Set(projects.map((p) => p.type))]}
                />
                <Select
                  name="Budget range"
                  value={budget}
                  onChange={(s) => change("budget", s)}
                  options={[all, ...budgets]}
                />
                <Select
                  name="Sort by"
                  value={sort}
                  onChange={(s) => change("sort", s)}
                  options={["Most relevant", "Newest"]}
                />
              </>
            )}
          </div>
        </div>
        <div
          className={`my-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#e3d4c6] pb-4 ${people ? "" : "sm:mt-8"}`}
        >
          <p className="text-base font-extrabold" role="status">
            {count}{" "}
            {people
              ? count === 1
                ? "sample profile"
                : "sample profiles"
              : count === 1
                ? "illustrative project"
                : "illustrative projects"}
          </p>
          <p className={`text-sm ${muted}`}>
            Showing {Math.min(limit, count)} of {count}
          </p>
        </div>
        {count ? (
          <div
            className={`grid gap-5 ${people ? "sm:grid-cols-2 lg:grid-cols-[minmax(0,1.1fr)_repeat(2,minmax(0,1fr))]" : "md:grid-cols-2"}`}
          >
            {people
              ? foundEngineers
                  .slice(0, limit)
                  .map((e, i) => (
                    <EngineerCard
                      key={e.id}
                      engineer={e}
                      featured={i === 0 && Math.min(limit, count) === 3}
                    />
                  ))
              : visibleProjects.map((p, i) => (
                  <ProjectCard
                    key={p.id}
                    project={p}
                    lead={
                      (i === 0 && (visibleProjects.length === 1 || visibleProjects.length > 2)) ||
                      (i === visibleProjects.length - 1 &&
                        visibleProjects.length > 2 &&
                        visibleProjects.length % 2 === 0)
                    }
                  />
                ))}
          </div>
        ) : (
          <div className={`${surface} px-5 py-12 text-center`}>
            <Icon name="search" size={32} className="mx-auto mb-3 text-copper" />
            <h2 className={sectionTitle}>No matches found</h2>
            <p className={`my-3 text-sm ${muted}`}>
              Try a broader search term, or clear a filter to see more examples.
            </p>
            <button className={primaryButton} onClick={reset}>
              Clear all filters
            </button>
          </div>
        )}
        {limit < count && (
          <div className="mt-7 flex justify-center">
            <button className={outlineButton} onClick={() => setLimit((n) => n + 3)}>
              Load more {people ? "profiles" : "projects"} <Icon name="arrow" size={16} />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
