import { Icon, Photo, type IconName } from "../components/Artwork";
import { shell } from "../styles/classes";

const steps = [
  {
    icon: "search",
    title: "Discover",
    body: "Find the discipline that fits your project stage and shortlist examples.",
  },
  {
    icon: "people",
    title: "Connect",
    body: "Use a clear brief to discuss deliverables, timing and responsibilities.",
  },
  {
    icon: "helmet",
    title: "Build",
    body: "Agree on milestones and document decisions before work begins.",
  },
] satisfies { icon: IconName; title: string; body: string }[];

export function Process() {
  return (
    <section
      aria-labelledby="process-title"
      className={`${shell} relative isolate mt-10 grid overflow-hidden rounded-[18px] bg-forest text-white sm:mt-16 lg:grid-cols-[minmax(210px,.95fr)_2fr_.72fr]`}
    >
      <div className="px-6 pt-6 lg:self-center lg:px-8 lg:py-6">
        <p className="text-sm font-bold tracking-[.06em] text-[#ecd6bc] uppercase">Simple &amp; Easy</p>
        <h2
          id="process-title"
          className="mt-1 font-editorial text-[clamp(1.85rem,3.3vw,3rem)] leading-[1.02] tracking-tight"
        >
          A Simpler Way to Build.
        </h2>
        <span aria-hidden="true" className="mt-3 block h-px w-12 bg-bronze" />
      </div>
      <ol className="grid gap-4 px-6 py-6 min-[560px]:grid-cols-3 lg:px-0">
        {steps.map(({ icon, title, body }, i) => (
          <li
            key={title}
            className="relative flex items-center gap-3 min-[560px]:block min-[560px]:text-center"
          >
            <span className="mx-0 grid size-12 shrink-0 place-items-center rounded-full bg-[#ffe1c9] text-[#af400e] min-[560px]:mx-auto">
              <Icon name={icon} size={24} />
            </span>
            <div>
              <h3 className="font-extrabold min-[560px]:mt-2">
                {i + 1}. {title}
              </h3>
              <p className="mx-auto max-w-42 text-sm leading-snug text-[#f1f4f8]">{body}</p>
            </div>
            {i < 2 && (
              <Icon
                name="arrow"
                size={16}
                className="absolute top-4 -right-4 hidden min-[560px]:block"
              />
            )}
          </li>
        ))}
      </ol>
      <div className="relative min-h-38 overflow-hidden lg:rounded-tl-[85%_100%] lg:border-l-[13px] lg:border-[#ffc99a]">
        <Photo
          name="about-engineers-planning"
          alt="Two engineers in hard hats and reflective vests talking at a construction site"
          className="absolute inset-0 h-full w-full object-cover object-[64%_25%]"
        />
      </div>
    </section>
  );
}
