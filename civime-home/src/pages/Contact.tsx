import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router";
import { engineers } from "../data/catalog";
import { Blueprint, Icon } from "../components/Artwork";
import { shell, muted, sectionTitle, glassPanel, studioBackdrop } from "../styles/classes";
import { Heading } from "../components/Headings";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const faqs = [
  [
    "Can I contact an engineer through CIVIME?",
    "Yes. You can submit an inquiry through this form, and it will be saved in the CIVIME database for review.",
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
    "Yes. Contact messages, login, and registration are now connected to the PostgreSQL backend.",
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

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(inquiry ? "Engineer inquiry" : "General question");
  const [message, setMessage] = useState(
    inquiry ? `Hello, I would like to inquire about ${inquiry.name} (${inquiry.role}).` : ""
  );
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const combinedMessage = [
      `Subject: ${subject}`,
      phone ? `Phone: ${phone}` : null,
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message: combinedMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("success");
      setFeedback("Your message has been sent and saved successfully.");
      setName("");
      setEmail("");
      setPhone("");
      setSubject("General question");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Could not connect to backend");
    }
  }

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
                Use the inquiry form below to reach out.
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
          <h2 className={sectionTitle}>{inquiry ? "Send a profile inquiry" : "Write an inquiry"}</h2>
          <p className={`mt-2 mb-5 border-b border-rule pb-4 text-sm leading-relaxed ${muted}`}>
            {inquiry
              ? `You’re sending an inquiry example for ${inquiry.name}. This message will be saved to the CIVIME database.`
              : "Fill in your details below. Your message will be saved to the CIVIME PostgreSQL database."}
          </p>

          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="grid gap-1 text-sm font-bold text-forest">
                Full Name
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="rounded-xl border border-rule bg-ivory px-3 py-2.5 text-sm font-normal text-forest outline-none focus:border-bronze"
                />
              </label>

              <label className="grid gap-1 text-sm font-bold text-forest">
                Email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="rounded-xl border border-rule bg-ivory px-3 py-2.5 text-sm font-normal text-forest outline-none focus:border-bronze"
                />
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="grid gap-1 text-sm font-bold text-forest">
                Phone <span className="font-normal text-forest/60">(optional)</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9999999999"
                  className="rounded-xl border border-rule bg-ivory px-3 py-2.5 text-sm font-normal text-forest outline-none focus:border-bronze"
                />
              </label>

              <label className="grid gap-1 text-sm font-bold text-forest">
                Subject
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="rounded-xl border border-rule bg-ivory px-3 py-2.5 text-sm font-normal text-forest outline-none focus:border-bronze"
                >
                  <option>General question</option>
                  <option>Project inquiry</option>
                  <option>Engineer inquiry</option>
                  <option>Platform feedback</option>
                </select>
              </label>
            </div>

            <label className="grid gap-1 text-sm font-bold text-forest">
              Message
              <textarea
                required
                minLength={10}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us a little about your question or project."
                className="rounded-xl border border-rule bg-ivory px-3 py-2.5 text-sm font-normal text-forest outline-none focus:border-bronze"
              />
            </label>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="rounded-xl bg-forest px-5 py-2.5 text-sm font-bold text-white transition hover:bg-forest/90 disabled:opacity-60"
              >
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>

              {feedback && (
                <p
                  className={`text-sm font-semibold ${
                    status === "success" ? "text-forest" : "text-red-700"
                  }`}
                >
                  {feedback}
                </p>
              )}
            </div>
          </form>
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