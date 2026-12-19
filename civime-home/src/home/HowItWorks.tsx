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
    ? "min-h-[330px] border-[#3d5849] bg-[#142b22] md:row-span-2 md:min-h-[420px]"
    : dark
      ? "min-h-[192px] border-[#43594b] bg-[#182f26]"
      : "min-h-[192px] border-[#dfcdb6] bg-[#f1e7d9]";
  return (
    <Link
      to={link}
      aria-labelledby={`work-feature-${index}`}
      className={`group relative isolate flex min-w-0 flex-col justify-between gap-5 overflow-hidden rounded-[24px] border p-5 shadow-[0_2px_4px_#203b300d,0_9px_22px_-10px_#203b3040] transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-bronze hover:shadow-lg sm:p-6 lg:p-7 ${surface} ${dark ? "text-white focus-visible:outline-forest" : "text-forest"}`}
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
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_0%,#f4ce982e,transparent_58%),linear-gradient(180deg,#13291f91_0%,#203b3012_32%,#18322661_47%,#142b22cf_61%,#10271ef7_82%,#10271e_100%),linear-gradient(105deg,#13291f69,transparent_82%)]"
          />
        </>
      )}
      {style === "blueprint" && (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_92%_0%,#a2a58b46,transparent_60%),radial-gradient(ellipse_at_bottom_right,#9d6a3633,transparent_64%),linear-gradient(122deg,#132b22_24%,#2d493b)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-3 right-3 -z-10 w-[60%] rounded-xl border border-[#ffdab6]/18 bg-[linear-gradient(90deg,#ffdab611_1px,transparent_1px),linear-gradient(#ffdab611_1px,transparent_1px)] bg-size-[18px_18px] [mask-image:linear-gradient(to_right,transparent,#000)]" />
          <Blueprint className="pointer-events-none absolute right-[-5%] bottom-3 -z-10 w-[76%] text-[#ffdab6]/36 [mask-image:linear-gradient(to_right,transparent_32%,#000_86%)]" />
        </>
      )}
      {style === "paper" && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,#fffdf6,transparent_62%),radial-gradient(ellipse_at_bottom_right,#c39b6b26,transparent_53%),linear-gradient(120deg,#fbf5eb_22%,#e9dac4)]"
          />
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
        </>
      )}
      <div aria-hidden="true" className={`pointer-events-none absolute inset-px -z-10 rounded-[inherit] border ${dark ? "border-white/10" : "border-white/60"}`} />
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`grid size-11 shrink-0 place-items-center rounded-[14px] border ${dark ? "border-[#f6dfc4]/30 bg-[#162f25]/80 text-[#ffe0bf]" : "border-bronze/45 bg-linen/75 text-copper"} ${photo ? "backdrop-blur-md" : ""}`}
          >
            <Icon name={icon} size={23} />
          </span>
          <span
            aria-hidden="true"
            className={`rounded-full px-2.5 py-1 text-xs font-bold tracking-[.17em] tabular-nums ${dark ? "border border-[#f6dfc4]/30 bg-[#162f25]/80 text-[#ffe0bf]" : "border border-bronze/45 bg-linen/75 text-copper"}`}
          >
            0{index + 1}
          </span>
        </div>
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${dark ? "border-white/30 bg-[#203b30]/80 text-white group-hover:bg-[#344b65]" : "border-bronze/45 bg-white/70 text-forest group-hover:bg-white"} ${photo ? "backdrop-blur-md" : ""}`}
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
          className={`mt-2 max-w-[38ch] leading-relaxed ${photo ? "text-base text-[#f6f2e9]" : dark ? "text-sm text-[#f0eade]" : "text-sm text-[#384339]"}`}
        >
          {body}
        </p>
      </div>
    </Link>
  );
}

export function HowItWorks() {
  return (
    <section
      id="how"
      aria-labelledby="how-title"
      className={`${shell} relative isolate mt-10 scroll-mt-6 pb-10 sm:mt-14 sm:pb-14`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-7 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[radial-gradient(ellipse_at_16%_38%,#fffaf2a6,transparent_62%),linear-gradient(180deg,transparent,#efe5d6_44%,#f1e9dc_79%,#f5f2eb)]"
      />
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
