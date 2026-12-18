import { Link } from "react-router";
import { type Project, type Engineer } from "../data/catalog";
import { Icon, Photo } from "./Artwork";
import { useProjectSaves } from "./ProjectSaves";
import { surface, primaryButton, outlineButton, muted, badge } from "../styles/classes";

export function locationName(city: string) {
  return `${city}, Maharashtra`;
}

export function ProfileImage({ engineer, className }: { engineer: Engineer; className: string }) {
  return engineer.image ? (
    <Photo
      name={engineer.image}
      alt="Illustrative portrait, not a verified professional"
      className={className}
    />
  ) : (
    <div
      className={`grid place-items-center bg-[#eddfd3] ${className}`}
      role="img"
      aria-label="Placeholder profile image"
    >
      <Icon name="people" size={58} />
    </div>
  );
}

export function ProjectCard({ project, lead = false }: { project: Project; lead?: boolean }) {
  const { favorites, toggle } = useProjectSaves();
  const saved = favorites.includes(project.id);
  return (
    <article
      className={`${surface} directory-card group relative gap-1 ${lead ? "md:col-span-2 md:grid md:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] md:p-3" : ""}`}
    >
      <div className="relative min-w-0 overflow-hidden rounded-[12px] bg-ivory">
        <Link
          to={`/projects/${project.id}`}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block h-full overflow-hidden"
        >
          <Photo
            name={project.image}
            alt=""
            className={`aspect-[1.85] w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035] ${lead ? "md:absolute md:inset-0 md:h-full" : ""}`}
          />
        </Link>
        <span className={`pointer-events-none absolute top-3 left-3 ${badge}`}>{project.category}</span>
        <button
          type="button"
          aria-label={`Save ${project.title}`}
          aria-pressed={saved}
          onClick={() => toggle(project.id)}
          className="directory-save absolute top-2 right-2 grid size-11 place-items-center rounded-full border border-white/80 bg-linen/95 text-forest shadow-sm backdrop-blur-md"
        >
          <Icon name="heart" size={19} className={saved ? "fill-current" : ""} />
        </button>
      </div>
      <div className={`flex min-w-0 flex-1 flex-col p-4 sm:p-5 ${lead ? "md:p-6 lg:p-8" : ""}`}>
        <p className={`flex items-center gap-1.5 text-sm ${muted}`}>
          <Icon name="pin" size={16} />
          {locationName(project.location)}
        </p>
        <h2
          className={`mt-2 font-editorial leading-tight text-forest ${lead ? "text-3xl lg:text-4xl" : "text-2xl"}`}
        >
          {project.title}
        </h2>
        <p className="mt-2 text-sm font-semibold text-copper">
          {project.type} · {project.meta}
        </p>
        <p className={`mt-3 text-sm leading-relaxed ${muted}`}>{project.detail}</p>
        <p className="mt-4 rounded-lg border border-rule bg-ivory px-3 py-2.5 text-sm">
          <strong>Example requirement:</strong> {project.requirements[0]}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 pt-3">
          <span className={badge}>Illustrative project</span>
          <Link
            className="group/detail inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-extrabold text-copper hover:underline"
            to={`/projects/${project.id}`}
            aria-label={`View details for ${project.title}`}
          >
            View Details{" "}
            <Icon
              name="arrow"
              size={16}
              className="motion-safe:transition-transform motion-safe:group-hover/detail:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function EngineerCard({
  engineer,
  featured = false,
}: {
  engineer: Engineer;
  featured?: boolean;
}) {
  return (
    <article
      className={`${surface} directory-card group ${featured ? "sm:col-span-2 sm:grid sm:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] sm:items-center lg:col-span-1 lg:flex lg:items-stretch lg:bg-[linear-gradient(155deg,#fbf9f4,#e8e9df)]" : ""}`}
    >
      <Link
        to={`/engineers/${engineer.id}`}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block min-w-0 overflow-hidden rounded-[15px]"
      >
        <ProfileImage
          engineer={engineer}
          className={engineer.image ? "h-auto w-full" : "aspect-[1.5] w-full text-forest"}
        />
        <span
          className={`absolute top-3 left-3 ${badge} border-white/80 bg-linen/90 shadow-sm backdrop-blur-sm`}
        >
          Sample profile
        </span>
      </Link>
      <div className="flex min-w-0 flex-1 flex-col p-4 lg:p-5">
        <p className="flex items-center gap-2 text-sm font-bold text-copper">
          <span aria-hidden="true" className="h-px w-4 shrink-0 bg-bronze" />
          {engineer.role}
        </p>
        <h2 className="mt-1.5 font-editorial text-[clamp(1.45rem,2.45vw,2.05rem)] leading-tight tracking-tight text-forest">
          {engineer.name}
        </h2>
        <p className={`mt-2 flex items-center gap-1.5 text-sm ${muted}`}>
          <Icon name="pin" size={16} />
          {locationName(engineer.location)}
        </p>
        <p className={`mt-3 text-sm leading-relaxed ${muted}`}>{engineer.detail}</p>
        <ul
          aria-label="Example expertise"
          className="mt-4 mb-4 flex flex-wrap gap-1.5 border-t border-rule pt-3"
        >
          {engineer.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-rule bg-ivory px-2.5 py-1 text-xs font-semibold text-forest"
            >
              {skill}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2">
          <Link
            className={`${primaryButton} group/profile`}
            to={`/engineers/${engineer.id}`}
            aria-label={`View profile: ${engineer.name}`}
          >
            View Profile{" "}
            <Icon
              name="arrow"
              size={16}
              className="motion-safe:transition-transform motion-safe:group-hover/profile:translate-x-0.5"
            />
          </Link>
          <Link className={outlineButton} to={`/contact?engineer=${engineer.id}`}>
            Preview Inquiry
          </Link>
        </div>
      </div>
    </article>
  );
}
