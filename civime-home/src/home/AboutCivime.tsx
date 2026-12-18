import { Link } from "react-router";

import { Icon, Photo, type IconName } from "../components/Artwork";
import { shell, textButton } from "../styles/classes";

const aboutHighlights = [
  { icon: "building", title: "One Platform, Multiple Opportunities" },
  { icon: "people", title: "Connecting Clients and Engineers" },
  { icon: "clipboard", title: "Supporting Better Project Decisions" },
] satisfies { icon: IconName; title: string }[];

export function AboutCivime() {
  return (
    <section
      id="about-civime"
      aria-labelledby="about-civime-title"
      className={`${shell} mt-10 grid items-stretch gap-5 border-y border-rule py-7 sm:mt-16 md:grid-cols-[1fr_1.12fr] md:gap-10 lg:py-10`}
    >
      <div className="self-center">
        <p className="mb-1 text-sm font-extrabold tracking-[.075em] text-[#a63b0d] uppercase">
          About CIVIME
        </p>
        <h2
          id="about-civime-title"
          className="max-w-[23ch] font-editorial text-[clamp(1.9rem,3.3vw,3.15rem)] leading-[1.05] tracking-tight text-forest"
        >
          Connecting Construction Ideas with the Right Expertise.
        </h2>
        <p className="mt-2 max-w-[66ch] text-sm leading-relaxed text-[#374451]">
          Projects go more smoothly when everyone understands the scope and knows who to involve. CIVIME
          brings example briefs and professional disciplines together to make that first decision easier.
        </p>
        <ul className="mt-3 space-y-1.5">
          {aboutHighlights.map(({ icon, title }) => (
            <li key={title} className="flex items-center gap-2.5 text-sm font-bold">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#ffe1c9] text-[#a63b0d]">
                <Icon name={icon} size={16} />
              </span>
              {title}
            </li>
          ))}
        </ul>
        <Link className={`${textButton} mt-2`} to="/about">
          Learn About CIVIME <Icon name="arrow" size={16} />
        </Link>
      </div>
      <div className="relative min-h-52 overflow-hidden rounded-[18px] bg-[#e6d9c9] md:min-h-72">
        <Photo
          name="feature-blueprint-closeup"
          alt="Two people reviewing an architectural floor plan on a table"
          className="absolute inset-0 h-full w-full object-cover object-[46%_55%]"
        />
      </div>
    </section>
  );
}
