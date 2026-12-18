import { useState } from "react";
import { useSearchParams } from "react-router";
import { engineers } from "../data/catalog";
import { Blueprint, Icon } from "../components/Artwork";
import { shell, muted, sectionTitle, glassPanel, studioBackdrop } from "../styles/classes";
import { Heading } from "../components/Headings";
import { FieldsForm, email, phone, fullName } from "../components/FieldsForm";

const faqs = [
  [
    "Can I contact an engineer through CIVIME?",
    "Not in this preview. Profiles are illustrative, and the inquiry form demonstrates the information that could be included in a first message.",
  ],
  [
    "What should I include in a project brief?",
    "Start with location, project category, current stage, intended timescale and the decision or deliverable you need help with. Include an indicative budget if you have one.",
  ],
  [
    "Are project listings and qualifications verified?",
    "The project briefs are examples and are not accepting applications. No qualifications, professional registrations or availability are claimed for sample profiles.",
  ],
  [
    "Does the site create accounts or send messages?",
    "No. The forms validate inputs in your browser but do not create accounts, send messages or store the information you enter.",
  ],
];

const contactChannels = [
  { label: "Email", path: "M3 6h18v12H3zM3 7l9 6 9-6" },
  {
    label: "Phone",
    path: "M8 3H5a2 2 0 0 0-2 2 16 16 0 0 0 16 16 2 2 0 0 0 2-2v-3l-5-2-2 2a12 12 0 0 1-6-6l2-2z",
  },
  {
    label: "Office address",
    path: "M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  },
];

function ContactFaq({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group min-w-0 rounded-[14px] border border-rule bg-linen p-1.5 transition-[border-color,background-color,box-shadow] duration-200 hover:border-bronze open:border-bronze open:bg-white open:shadow-paper faq-item">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-sm font-bold leading-snug text-forest [&::-webkit-details-marker]:hidden">
        {question}
        <span
          aria-hidden="true"
          className="grid size-7 shrink-0 place-items-center rounded-full border border-rule bg-ivory text-copper transition-colors group-open:bg-forest group-open:text-white"
        >
          <Icon
            name="right"
            size={14}
            className="motion-safe:transition-transform motion-safe:group-open:rotate-90"
          />
        </span>
      </summary>
      <p className={`mx-3 border-t border-rule pt-3 pb-3 text-sm leading-relaxed ${muted}`}>{answer}</p>
    </details>
  );
}

export function Contact() {
  const [params] = useSearchParams();
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const inquiry = engineers.find((e) => e.id === params.get("engineer"));
  return (
    <div className={studioBackdrop}>
      <section className="bg-[radial-gradient(ellipse_at_85%_0%,#b9956c45,transparent_62%),linear-gradient(150deg,#f5f2eb,#e3e6dc)]">
        <div
          className={`${shell} isolate grid items-center gap-3 pt-6 pb-8 sm:gap-5 sm:pt-9 sm:pb-12 md:grid-cols-[minmax(0,.94fr)_minmax(0,1.16fr)]`}
        >
          <div
            className={`${glassPanel} relative isolate z-10 min-w-0 overflow-hidden px-5 py-7 sm:px-8 md:-mr-7 lg:-mr-10 lg:px-10 lg:py-9 [&>h1]:text-[clamp(2.35rem,5vw,5rem)]`}
          >
            <Blueprint className="pointer-events-none absolute right-0 bottom-1 -z-10 w-[48%] text-bronze/22" />
            <Heading tag="Contact CIVIME" title="Let's Build a Connection.">
              <p>
                Have a question about CIVIME, preparing a project brief or finding the right discipline?
                Use the sample inquiry form to see what information is helpful when reaching out.
              </p>
            </Heading>
          </div>
          <div className="min-w-0 rounded-[22px] border border-white/90 bg-linen/75 p-1.5 shadow-[0_18px_40px_-19px_#203b3060] sm:p-2">
            {heroImageFailed ? (
              <div
                role="img"
                aria-label="Engineering team photograph unavailable"
                className="grid aspect-[1027/615] place-items-center rounded-[15px] bg-ivory text-forest"
              >
                <Icon name="building" size={36} />
              </div>
            ) : (
              <img
                src="/civime/contact-blueprint.png"
                alt="Three construction professionals reviewing a blueprint"
                width={1027}
                height={615}
                className="block h-auto w-full rounded-[15px] object-contain"
                onError={() => setHeroImageFailed(true)}
              />
            )}
          </div>
        </div>
      </section>
      <section
        className={`${shell} relative z-10 -mt-3 grid gap-4 pb-10 sm:-mt-5 sm:gap-5 sm:pb-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]`}
      >
        <div
          className={`${glassPanel} bg-[linear-gradient(145deg,#ffffff70,transparent_65%)] p-5 sm:p-8 lg:p-9 inquiry-panel`}
        >
          <h2 className={sectionTitle}>{inquiry ? "Preview a profile inquiry" : "Write an inquiry"}</h2>
          <p className={`mt-2 mb-5 border-b border-rule pb-4 text-sm leading-relaxed ${muted}`}>
            {inquiry
              ? `You’re viewing an inquiry example for ${inquiry.name}. This profile cannot receive messages.`
              : "This is a browser-only form preview. Use sample details. Nothing is sent or stored."}
          </p>
          <FieldsForm
            compact
            key={inquiry?.id ?? "contact"}
            specs={[
              fullName,
              email,
              { ...phone, optional: true },
              {
                name: "subject",
                title: "Subject",
                options: [
                  "General question",
                  "Project inquiry",
                  "Engineer inquiry",
                  "Platform feedback",
                ],
              },
              {
                name: "message",
                title: "Message",
                type: "textarea",
                min: 10,
                placeholder: "Tell us a little about your question or project.",
              },
            ]}
            initial={inquiry ? { subject: "Engineer inquiry" } : undefined}
            submit="Preview Message"
            success="Your message passed the form checks. It wasn’t sent or saved."
          />
        </div>
        <aside className="relative isolate flex flex-col overflow-hidden rounded-[22px] border border-forest bg-forest bg-[radial-gradient(ellipse_at_100%_0%,#b9956c48,transparent_65%)] p-5 text-white shadow-paper sm:p-8">
          <Blueprint className="pointer-events-none absolute right-0 bottom-1 -z-10 w-[64%] text-bronze/25" />
          <h2 className="font-editorial text-2xl sm:text-3xl">Contact information</h2>
          <p className="mt-2 text-sm leading-relaxed">
            Official contact channels have not been published.
          </p>
          <dl className="mt-5 grid gap-2 text-sm">
            {contactChannels.map(({ label, path }) => (
              <div
                key={label}
                className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-white/20 bg-white/8 px-3 py-2 backdrop-blur-sm transition-colors hover:border-white/35 hover:bg-white/12"
              >
                <dt className="flex items-center gap-2.5 font-bold">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/20 bg-forest/80 text-[#ecd6bc]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={path} />
                    </svg>
                  </span>
                  {label}
                </dt>
                <dd className="text-ivory">Not yet published</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto pt-5">
            <p className="text-sm font-bold">Social channels</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                ["linkedin", "LinkedIn"],
                ["instagram", "Instagram"],
                ["youtube", "YouTube"],
              ].map(([icon, name]) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-forest/90 px-3 py-2 text-sm"
                  title="Official link not provided"
                >
                  <Icon
                    name={icon as "linkedin" | "instagram" | "youtube"}
                    size={16}
                    className="text-[#ecd6bc]"
                  />
                  {name}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm">Official social links are not available yet.</p>
          </div>
        </aside>
        <div className="grid gap-3 rounded-[22px] border border-rule bg-[#eee8de] p-3 sm:p-4 lg:col-span-2 lg:grid-cols-[minmax(0,.68fr)_minmax(0,1.5fr)]">
          <div className="relative isolate overflow-hidden rounded-[15px] border border-rule bg-[#e5e8de] p-5 sm:p-6">
            <Blueprint className="pointer-events-none absolute right-0 bottom-0 -z-10 w-[65%] text-forest/15" />
            <h2 className={sectionTitle}>Frequently asked questions</h2>
          </div>
          <div className="grid items-start gap-3 sm:grid-cols-2">
            {faqs.map(([question, answer]) => (
              <ContactFaq key={question} question={question} answer={answer} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
