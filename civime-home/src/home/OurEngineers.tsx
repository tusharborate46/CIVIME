import { useState } from "react";
import { Link } from "react-router";
import { engineers, type Engineer } from "../data/catalog";
import { Icon, Photo } from "../components/Artwork";
import { shell, button, surface, circleButton, primaryButton } from "../styles/classes";
import { SectionHeader } from "../components/Headings";

const featuredEngineers = engineers.slice(0, 4);
const featuredIntroductions: Record<string, string> = {
  "structural-engineer": "Turns residential concepts into coordinated structural drawings.",
  architect: "Shapes early design through room layouts and site planning.",
  "civil-engineer": "Plans site preparation, quantities and drainage for construction.",
  "site-supervisor": "Coordinates site work and keeps progress and inspection records.",
};

function EngineerProfileCard({ engineer }: { engineer: Engineer }) {
  return (
    <article
      className={`${surface} group flex min-w-0 flex-col overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-bronze hover:shadow-lg focus-within:shadow-lg`}
    >
      <div className="relative aspect-[1.6] overflow-hidden bg-[#ead8c7]">
        {engineer.image ? (
          <Photo
            name={engineer.image}
            alt="Illustrative portrait, not a verified professional"
            className="h-full w-full object-cover object-[50%_18%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
          />
        ) : (
          <div className="grid h-full place-items-center text-sm font-medium text-[#53483e]">
            Portrait unavailable
          </div>
        )}
        <span className="absolute top-3 left-3 rounded-full border border-white/75 bg-[#fffbf6] px-2.5 py-1 text-xs font-bold text-[#913b11] shadow-sm">
          Sample Profile
        </span>
      </div>
      <div className="flex flex-1 flex-col px-3.5 pt-4 pb-4 xl:px-4.5">
        <h3 className="font-editorial text-xl leading-tight tracking-tight text-forest xl:text-2xl">
          {engineer.name}
        </h3>
        <p className="mt-1 text-sm font-semibold text-[#913b11]">{engineer.role}</p>
        <p className="mt-2 flex items-center gap-1.5 text-sm leading-snug text-[#455360]">
          <Icon name="pin" size={15} />
          {engineer.location}
        </p>
        <p className="mt-3 flex-1 text-sm leading-snug text-[#374451]">
          {featuredIntroductions[engineer.id] ?? engineer.detail}
        </p>
        <ul
          aria-label="Example expertise"
          className="mt-3 mb-4 flex min-h-[3.5rem] flex-wrap content-start gap-1.5 border-t border-[#efddcf] pt-3"
        >
          {engineer.skills.slice(0, 3).map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-[#eed8c5] bg-[#fff0e2] px-2 py-1 text-xs leading-tight font-semibold text-[#813a16]"
            >
              {skill}
            </li>
          ))}
        </ul>
        <Link
          to={`/engineers/${engineer.id}`}
          aria-label={`View profile: ${engineer.name}`}
          className={`${primaryButton} group/profile w-full`}
        >
          View Profile{" "}
          <Icon
            name="arrow"
            size={16}
            className="motion-safe:transition-transform motion-safe:group-hover/profile:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}

export function OurEngineers() {
  const [engineerOffset, setEngineerOffset] = useState(0);
  const visibleEngineers = [
    ...featuredEngineers.slice(engineerOffset),
    ...featuredEngineers.slice(0, engineerOffset),
  ];
  return (
    <section
      id="engineers"
      aria-label="Our Engineers — Sample Profiles"
      className={`${shell} mt-10 border-t border-rule pt-7 sm:mt-16 sm:pt-9`}
    >
      <SectionHeader
        eyebrow="Our Engineers · Sample Profiles"
        title="Meet the People Behind Great Spaces"
        extra={
          <div className="flex flex-wrap items-center gap-2">
            <Link
              className={`${button} border border-[#dec5b3] bg-[#fffbf6] text-[#913b11] hover:bg-[#fff0e2]`}
              to="/engineers"
            >
              View All Engineers <Icon name="arrow" size={16} />
            </Link>
            <button
              type="button"
              aria-label="Previous engineer"
              aria-controls="featured-engineer-list"
              className={circleButton}
              onClick={() =>
                setEngineerOffset((n) => (n + featuredEngineers.length - 1) % featuredEngineers.length)
              }
            >
              <Icon name="left" size={17} />
            </button>
            <button
              type="button"
              aria-label="Next engineer"
              aria-controls="featured-engineer-list"
              className={circleButton}
              onClick={() => setEngineerOffset((n) => (n + 1) % featuredEngineers.length)}
            >
              <Icon name="right" size={17} />
            </button>
          </div>
        }
      />
      <p className="mb-4 text-sm leading-relaxed text-[#53483e]">
        These profiles illustrate engineering roles. They do not represent verified professionals
        available for hire.
      </p>
      <p className="sr-only" role="status">
        {visibleEngineers[0]?.name} is first in the profile list.
      </p>
      <div
        id="featured-engineer-list"
        className="grid grid-cols-1 gap-4 min-[450px]:grid-cols-2 lg:grid-cols-4"
      >
        {visibleEngineers.map((engineer) => (
          <EngineerProfileCard key={engineer.id} engineer={engineer} />
        ))}
      </div>
    </section>
  );
}
