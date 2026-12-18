import { Link } from "react-router";

import { Blueprint, Icon, Photo } from "../components/Artwork";
import {
  shell,
  surface,
  orangeButton,
  outlineButton,
  muted,
  sectionTitle,
  glassPanel,
} from "../styles/classes";
import { Eyebrow, Intro } from "../components/Headings";

export function About() {
  const values = [
    [
      "Clear information",
      "A useful listing explains scope, location and the kind of expertise needed. A useful profile tells clients what a professional actually does.",
    ],
    [
      "Honest representation",
      "We distinguish illustrations from live work and leave qualifications, outcomes and availability unpublished when they are not verified.",
    ],
    [
      "Mutual fit",
      "Project teams work better when both sides understand responsibilities, constraints and what a successful engagement would look like.",
    ],
  ];
  return (
    <>
      <Intro
        composition="editorial"
        tag="About CIVIME"
        title="Building Connections. Creating Opportunities."
        image="about-engineers-planning"
        imageAlt="Two engineers discussing construction plans at a work site"
        imagePosition="object-[65%_25%]"
      >
        <p>
          CIVIME is a civil engineering marketplace concept for the people who commission, design and
          deliver construction projects. It puts project briefs and professional disciplines in one place
          so the first conversation can start with better information.
        </p>
      </Intro>
      <section
        className={`${shell} isolate grid items-center gap-4 py-8 sm:py-12 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:py-14`}
      >
        <div className="rounded-[22px] border border-white/80 bg-[#e8ddcd] p-2 shadow-paper md:col-start-2 md:row-start-1 lg:-ml-8">
          <Photo
            name="market-viaduct"
            alt="Concrete infrastructure under construction, seen from below"
            className="h-auto w-full rounded-[15px]"
          />
        </div>
        <div className="relative z-10 rounded-[22px] border border-white/85 bg-linen/95 p-5 shadow-paper backdrop-blur-sm sm:p-8 md:col-start-1 md:row-start-1">
          <Eyebrow>Why CIVIME was created</Eyebrow>
          <h2 className={sectionTitle}>Good work starts with finding the right people.</h2>
          <p className={`mt-4 leading-relaxed ${muted}`}>
            Clients often start with scattered referrals and an incomplete brief. Independent
            professionals often hear about work without enough detail to judge fit. CIVIME was created to
            make that early stage clearer for both sides.
          </p>
          <p className={`mt-4 leading-relaxed ${muted}`}>
            Homeowners, businesses and property teams can learn how to scope an enquiry. Engineers,
            architects, designers, surveyors and site teams can see how their work fits into a wider
            project.
          </p>
        </div>
      </section>
      <section className="bg-forest text-white">
        <div className={`${shell} grid py-10 sm:py-13 lg:grid-cols-[.8fr_2fr] lg:gap-10`}>
          <div>
            <p className="mb-3 text-sm font-bold tracking-widest text-[#ecd6bc] uppercase">
              From brief to conversation
            </p>
            <h2 className="font-editorial text-3xl leading-tight sm:text-4xl">
              How the connection works
            </h2>
          </div>
          <ol className="mt-7 grid gap-5 md:grid-cols-3 lg:mt-0">
            {(
              [
                [
                  "clipboard",
                  "Define the scope",
                  "Describe the location, stage, constraints and deliverables before reaching out.",
                ],
                [
                  "search",
                  "Compare the fit",
                  "Use project categories or professional specializations to narrow the options.",
                ],
                [
                  "people",
                  "Start a conversation",
                  "Ask about deliverables, availability and next steps before making a commitment. This preview shows the inquiry flow only.",
                ],
              ] as const
            ).map(([icon, title, body], i) => (
              <li className="border-t border-[#708398] pt-5" key={title}>
                <div className="flex items-center justify-between text-[#ffd0aa]">
                  <Icon name={icon} size={26} />
                  <span className="text-sm font-bold">0{i + 1}</span>
                </div>
                <h3 className="mt-3 text-lg font-extrabold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section
        className={`${shell} grid gap-4 py-9 sm:gap-5 sm:py-13 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]`}
      >
        <div className={`${glassPanel} flex flex-col p-5 sm:p-7 lg:p-9`}>
          <Eyebrow>Who it serves</Eyebrow>
          <h2 className={sectionTitle}>Two sides of the same project</h2>
          <div className="mt-5 grid flex-1 gap-3 lg:grid-cols-2">
            <div className="rounded-xl border border-rule bg-[#eee4d5] p-4">
              <h3 className="font-editorial text-xl text-forest">For clients</h3>
              <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
                Learn what to put in a brief, compare disciplines and identify the questions to ask
                before agreeing to a scope.
              </p>
            </div>
            <div className="rounded-xl border border-rule bg-[#e8e9df] p-4">
              <h3 className="font-editorial text-xl text-forest">For professionals</h3>
              <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
                Make your specialization easier to discover and evaluate project scope before investing
                time in a conversation.
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-[22px] border border-forest bg-forest bg-[linear-gradient(145deg,#b9956c28,transparent_65%)] p-5 text-ivory shadow-paper sm:p-7 lg:p-9 [&>p:first-child]:text-[#ecd6bc]">
          <Eyebrow>Mission & vision</Eyebrow>
          <div>
            <h3 className="font-editorial text-2xl text-white">Our mission</h3>
            <p className="mt-2 text-sm leading-relaxed">
              Make civil engineering expertise and project requirements easier to understand, discover
              and compare.
            </p>
          </div>
          <div className="mt-4 border-t border-bronze/55 pt-4">
            <h3 className="font-editorial text-2xl text-white">Our vision</h3>
            <p className="mt-2 text-sm leading-relaxed">
              A construction market where independent specialists and smaller clients can connect with
              the same clarity as larger teams.
            </p>
          </div>
        </div>
        <div className="mt-4 border-t border-rule pt-5 md:col-span-2">
          <Eyebrow>Platform values</Eyebrow>
          <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
            {values.map(([title, body], i) => (
              <div
                key={title}
                className={`${surface} p-5 transition-[border-color,box-shadow,translate] duration-300 hover:border-bronze hover:shadow-lg motion-safe:hover:-translate-y-0.5 ${i === 1 ? "bg-[linear-gradient(135deg,#fbf9f4,#e9dfcf)]" : ""}`}
              >
                <div aria-hidden="true" className="mb-3 h-px w-8 bg-ember" />
                <h3 className="font-editorial text-2xl text-forest">{title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        className={`${shell} relative isolate mb-10 overflow-hidden rounded-[22px] border border-forest bg-forest bg-[radial-gradient(ellipse_at_90%_10%,#b9956c42,transparent_65%)] p-5 text-ivory shadow-paper sm:p-9 lg:p-11`}
      >
        <Blueprint className="pointer-events-none absolute right-0 bottom-0 -z-10 hidden w-[46%] text-bronze/40 md:block" />
        <div className="rounded-[16px] border border-white/20 bg-forest/90 p-5 backdrop-blur-sm sm:p-7 md:max-w-[70%] lg:max-w-[60%]">
          <h2 className="font-editorial text-[clamp(1.8rem,3.7vw,3.5rem)] leading-[1.05] tracking-tight text-white">
            See what a better brief looks like.
          </h2>
          <p className="mt-3">Browse examples or preview how to join as a client or professional.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link className={orangeButton} to="/projects">
              Explore Projects <Icon name="arrow" size={16} />
            </Link>
            <Link className={outlineButton} to="/register">
              Join CIVIME
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
