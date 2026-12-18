import { useState, useRef } from "react";
import { Link } from "react-router";
import { projects, type Project } from "../data/catalog";
import { Icon, Photo } from "../components/Artwork";
import { useProjectSaves } from "../components/ProjectSaves";
import { shell, button, surface, primaryButton } from "../styles/classes";
import { SectionHeader } from "../components/Headings";

const featured = projects.slice(0, 3);

function FeaturedProjectCard({
  project,
  saved,
  onToggleSave,
}: {
  project: Project;
  saved: boolean;
  onToggleSave: () => void;
}) {
  const detailPath = `/projects/${project.id}`;
  return (
    <article
      className={`${surface} group relative flex min-w-0 flex-col overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-bronze hover:shadow-lg focus-within:shadow-lg`}
    >
      <Link
        to={detailPath}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[2.05] overflow-hidden bg-[#ead8c7]"
      >
        <Photo
          name={project.image}
          alt=""
          className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.035]"
        />
      </Link>
      <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-white/80 bg-[#fffbf6] px-3 py-1.5 text-xs font-bold text-[#172c46] shadow-sm">
        {project.category}
      </span>
      <button
        type="button"
        aria-label={`Save ${project.title}`}
        aria-pressed={saved}
        onClick={onToggleSave}
        className="absolute top-2 right-2 grid size-11 place-items-center rounded-full border border-white/75 bg-[#fffbf6] text-[#172c46] shadow-sm transition-colors hover:bg-[#ffead8] aria-pressed:border-[#a63b0d] aria-pressed:bg-[#a63b0d] aria-pressed:text-white aria-pressed:hover:bg-[#913b11] focus-visible:outline-[#172c46]"
      >
        <Icon name="heart" size={19} className={saved ? "fill-current" : ""} />
      </button>
      <div className="relative flex flex-1 flex-col px-4 pt-5 pb-4 lg:px-5">
        <span className="pointer-events-none absolute bottom-[calc(100%+.65rem)] left-3 inline-flex items-center gap-1.5 rounded-full bg-[#172c46] px-2.5 py-1 text-sm font-medium text-white shadow-sm">
          <Icon name="pin" size={14} />
          {project.location}
        </span>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-snug font-medium text-[#455360]">
          <span className="font-bold text-[#913b11]">Illustrative sample</span>
          <span aria-hidden="true" className="size-1 shrink-0 rounded-full bg-[#bc7854]" />
          {project.type}
        </p>
        <h3 className="mt-2 font-editorial text-[clamp(1.45rem,2.25vw,1.95rem)] leading-tight tracking-tight text-forest">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#52554d]">{project.detail}</p>
        <div className="mt-4 mb-4 flex-1 border-t border-rule py-3.5">
          <h4 className="text-sm font-extrabold text-[#913b11]">Project Scope</h4>
          <p className="mt-1 text-sm leading-snug text-[#374451]">{project.meta}</p>
          <div className="mt-3 border-t border-[#e7d3c3] pt-3">
            <h4 className="text-sm font-extrabold text-[#913b11]">Key Requirements</h4>
            <ul className="mt-1.5 list-outside list-disc space-y-1 pl-4 text-sm leading-snug text-[#374451] marker:text-[#a63b0d]">
              {project.requirements.map((requirement) => (
                <li key={requirement}>{requirement}</li>
              ))}
            </ul>
          </div>
        </div>
        <Link
          to={detailPath}
          className="group/details flex min-h-11 items-center justify-between gap-2 rounded-full border border-[#e4cdbb] bg-[#fffbf6] px-3.5 text-sm font-bold text-[#913b11] transition-colors hover:border-[#c99775] hover:bg-[#fff0e2]"
        >
          <span>
            View Details<span className="sr-only"> for {project.title}</span>
          </span>
          <Icon
            name="arrow"
            size={17}
            className="motion-safe:transition-transform motion-safe:group-hover/details:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}

export function FeaturedProjects() {
  const { favorites: allFavorites, toggle } = useProjectSaves();
  const favorites = featured
    .filter((project) => allFavorites.includes(project.id))
    .map((project) => project.id);
  const [savedOnly, setSavedOnly] = useState(false);
  const savedFilter = useRef<HTMLButtonElement>(null);
  const displayProjects = savedOnly ? featured.filter((p) => favorites.includes(p.id)) : featured;
  function toggleFavorite(id: string) {
    if (savedOnly && favorites.includes(id)) savedFilter.current?.focus();
    toggle(id);
  }
  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className={`${shell} mt-10 border-t border-rule pt-7 sm:mt-16 sm:pt-9`}
    >
      <SectionHeader
        eyebrow="Featured Projects · Illustrative listings"
        title="Projects That Inspire"
        extra={
          <div className="flex flex-wrap items-center gap-2">
            <button
              ref={savedFilter}
              type="button"
              aria-pressed={savedOnly}
              aria-controls="featured-project-list"
              onClick={() => setSavedOnly(!savedOnly)}
              className={`${button} border border-[#dec5b3] bg-[#fffbf6] text-[#913b11] hover:bg-[#fff0e2] aria-pressed:border-[#a63b0d] aria-pressed:bg-[#ffe6d2]`}
            >
              <Icon name="heart" size={16} />
              Saved ({favorites.length})
            </button>
            <Link to="/projects" className={primaryButton}>
              View All Projects <Icon name="arrow" size={16} />
            </Link>
          </div>
        }
      />
      <p className="mb-4 text-sm leading-relaxed text-[#53483e]">
        These sample briefs are not active customer listings.
      </p>
      <p className="sr-only" role="status">
        {favorites.length} {favorites.length === 1 ? "project" : "projects"} saved in this preview.
      </p>
      <div id="featured-project-list" className="grid gap-4 md:grid-cols-3 lg:gap-5">
        {displayProjects.map((project) => (
          <FeaturedProjectCard
            key={project.id}
            project={project}
            saved={favorites.includes(project.id)}
            onToggleSave={() => toggleFavorite(project.id)}
          />
        ))}
        {!displayProjects.length && (
          <p className={`${surface} p-5 md:col-span-3`}>
            No saved projects yet. Turn off the Saved filter and select a heart on a featured project to
            save it.
          </p>
        )}
      </div>
    </section>
  );
}
