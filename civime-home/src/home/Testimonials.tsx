import { Link } from "react-router";
import { Icon } from "../components/Artwork";
import { shell, surface, textButton } from "../styles/classes";
import { SectionHeader } from "../components/Headings";

export function Testimonials() {
  return (
    <section
      className={`${shell} ${surface} mt-10 grid gap-4 p-5 sm:p-7 md:grid-cols-[1fr_1.2fr] md:items-center`}
    >
      <SectionHeader eyebrow="Testimonials" title="Real feedback, when it’s available." />
      <div className="border-l-2 border-[#f47716] pl-5">
        <p className="text-sm leading-relaxed text-[#374451]">
          CIVIME has not published verified testimonials or ratings. When they’re available, this section
          will make clear what work was commissioned, how the team communicated and how the project was
          delivered.
        </p>
        <Link className={textButton} to="/contact">
          Preview the Feedback Form <Icon name="arrow" size={16} />
        </Link>
      </div>
    </section>
  );
}
