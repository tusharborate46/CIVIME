import { Link } from "react-router";

import { Blueprint, Icon, Photo, type IconName } from "../components/Artwork";
import { shell } from "../styles/classes";

const features = [
  {
    icon: "people",
    title: "Discover Engineers",
    body: "Compare specializations and understand which professionals typically work at each stage of a build.",
    link: "/engineers",
    style: "photo",
  },
  {
    icon: "building",
    title: "Explore Project Briefs",
    body: "Browse examples to understand how location, scope and deliverables shape different kinds of projects.",
    link: "/projects",
    style: "blueprint",
  },
  {
    icon: "clipboard",
    title: "Prepare an Inquiry",
    body: "Try a first message using your project type, location and the decision you need help with.",
    link: "/contact",
    style: "paper",
  },
] satisfies {
  icon: IconName;
  title: string;
  body: string;
  link: string;
  style: "photo" | "blueprint" | "paper";
}[];

function WorkFeature({ feature, index }: { feature: (typeof features)[number]; index: number }) {
  const { icon, title, body, link, style } = feature;
  const photo = style === "photo";
  const dark = style !== "paper";
  const surface = photo
    ? "min-h-[330px] border-forest bg-forest md:row-span-2 md:min-h-[420px]"
    : dark
      ? "min-h-[192px] border-forest bg-forest"
      : "min-h-[192px] border-rule bg-[#ece1d1]";
  return (
    <Link
      to={link}
      aria-labelledby={`work-feature-${index}`}
      className={`group relative isolate flex min-w-0 flex-col justify-between gap-6 overflow-hidden rounded-[18px] border p-5 shadow-paper transition-shadow duration-300 hover:shadow-lg sm:p-6 lg:p-7 ${surface} ${dark ? "text-white focus-visible:outline-forest" : "text-forest"}`}
    >
      {photo && (
        <>
          <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
            <Photo
              name="feature-blueprint-closeup"
              alt=""
              className="h-full w-full object-cover object-[50%_46%] brightness-90 saturate-[.78] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#162b21ae,transparent_32%,#14291f99_48%,#172e23f5_67%,#172e23)]"
          />
        </>
      )}
      {style === "blueprint" && (
        <Blueprint className="pointer-events-none absolute right-[-13%] bottom-3 -z-10 w-[88%] text-[#ffceab]/28 [mask-image:linear-gradient(to_right,transparent_15%,#000_80%)]" />
      )}
      {style === "paper" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 184 150"
          fill="none"
          className="pointer-events-none absolute -right-4 -bottom-7 -z-10 w-44 rotate-[-10deg] text-[#a63b0d]/18 sm:w-48"
        >
          <path
            d="M23 10h121l21 21v107H23zM144 10v22h21M33 22h85M37 120h111M37 126h91M44 80h60m-60 9h83m-83 9h83"
            stroke="currentColor"
          />
          <path
            d="M41 35h49v34H41zM46 62l13-14 11 10 8-7 7 6m16-13h38m-38 8h25m-25 8h34M15 16h-5v116h5m156 7h6V37h-6"
            stroke="currentColor"
            strokeDasharray="2 2"
          />
        </svg>
      )}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`grid size-11 shrink-0 place-items-center rounded-[14px] border ${dark ? "border-white/25 bg-[#14263d]/70 text-[#ffd1a9]" : "border-[#efcfb6] bg-white/55 text-[#a63b0d]"} ${photo ? "backdrop-blur-md" : ""}`}
          >
            <Icon name={icon} size={23} />
          </span>
          <span
            aria-hidden="true"
            className={`rounded-full px-2 py-1 text-xs font-bold tracking-[.12em] tabular-nums ${photo ? "bg-[#14263d]/85 text-[#ffd1a9]" : dark ? "text-[#ffd1a9]" : "text-[#a63b0d]"}`}
          >
            0{index + 1}
          </span>
        </div>
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${dark ? "border-white/30 bg-[#14263d]/70 text-white group-hover:bg-[#344b65]" : "border-[#ecd1bc] bg-white/60 text-[#172c46] group-hover:bg-white"} ${photo ? "backdrop-blur-md" : ""}`}
        >
          <Icon
            name="arrow"
            size={19}
            className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
          />
        </span>
      </div>
      <div className="relative">
        {photo && <span aria-hidden="true" className="mb-3 block h-0.5 w-8 bg-[#f47716]" />}
        <h3
          id={`work-feature-${index}`}
          className={`font-editorial tracking-tight ${photo ? "text-[clamp(1.85rem,3.5vw,3.25rem)] leading-[1.04]" : "text-[clamp(1.4rem,2.25vw,2rem)] leading-tight"}`}
        >
          {title}
        </h3>
        <p
          className={`mt-2 max-w-[38ch] leading-relaxed ${photo ? "text-base text-[#f3f5f8]" : dark ? "text-sm text-[#e3ebf4]" : "text-sm text-[#394654]"}`}
        >
          {body}
        </p>
      </div>
    </Link>
  );
}

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className={`${shell} mt-10 scroll-mt-6 sm:mt-14`}>
      <div className="mb-5 sm:mb-7">
        <p className="mb-2 flex items-center gap-2.5 text-sm font-extrabold tracking-[.11em] text-[#a63b0d] uppercase">
          <span aria-hidden="true" className="h-0.5 w-6 bg-[#f47716]" />
          How CIVIME Works
        </p>
        <h2
          id="how-title"
          className="max-w-[26ch] font-editorial text-[clamp(2rem,4.3vw,3.8rem)] leading-[1.02] tracking-tight text-forest"
        >
          Everything Your Project Needs, in One Place.
        </h2>
      </div>
      <div className="grid gap-3 sm:gap-4 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:auto-rows-fr">
        {features.map((feature, index) => (
          <WorkFeature key={feature.link} feature={feature} index={index} />
        ))}
      </div>
    </section>
  );
}
