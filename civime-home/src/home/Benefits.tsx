import { Blueprint, Icon, type IconName } from "../components/Artwork";
import { shell } from "../styles/classes";
import { SectionHeader } from "../components/Headings";

const benefits = [
  {
    icon: "home",
    title: "For Clients",
    audience: "Homeowners & Businesses",
    list: [
      "Connect with civil engineering professionals.",
      "Explore relevant construction projects.",
      "Share project requirements.",
      "Find suitable professionals for your needs.",
    ],
  },
  {
    icon: "helmet",
    title: "For Engineers",
    audience: "Independent & Small-Scale",
    list: [
      "Discover project opportunities.",
      "Showcase skills and expertise.",
      "Connect with potential clients.",
      "Explore projects matching your specialization.",
    ],
  },
] satisfies { icon: IconName; title: string; audience: string; list: string[] }[];

export function Benefits() {
  return (
    <section id="about" className={`${shell} relative isolate mt-8 scroll-mt-6`}>
      <Blueprint className="pointer-events-none absolute right-0 bottom-0 -z-10 hidden w-[33%] text-[#a36a45]/30 xl:block" />
      <SectionHeader eyebrow="Why CIVIME" title="Made for Clients. Built for Engineers." />
      <div className="grid gap-5 md:grid-cols-2 xl:w-[75%]">
        {benefits.map(({ icon, title, audience, list }) => (
          <div key={title} className="flex gap-3 md:last:border-l md:last:border-[#ead4c0] md:last:pl-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#ffe1c9] text-[#c54c11]">
              <Icon name={icon} size={26} />
            </span>
            <div>
              <h3 className="text-base font-extrabold">
                {title} <span className="text-sm font-semibold">({audience})</span>
              </h3>
              <ul className="mt-2 space-y-1.5">
                {list.map((text) => (
                  <li key={text} className="flex items-start gap-2 text-sm leading-snug">
                    <Icon name="check" size={16} className="text-[#bb4512]" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
