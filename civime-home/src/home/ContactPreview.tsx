import { Link } from "react-router";
import { Icon } from "../components/Artwork";
import { shell, textButton } from "../styles/classes";
import { SectionHeader } from "../components/Headings";

export function ContactPreview() {
  return (
    <section
      id="contact"
      className={`${shell} mt-8 grid gap-4 border-t border-[#dec4ae] pt-6 md:grid-cols-[1fr_1fr] md:items-center`}
    >
      <SectionHeader eyebrow="Contact preview" title="Not sure where to start?" />
      <div>
        <p className="text-sm leading-relaxed text-[#374451]">
          Check the FAQs for guidance on preparing a brief and choosing a specialization. You can also
          try the inquiry form. It won’t send or store your message.
        </p>
        <Link to="/contact" className={textButton}>
          Visit Contact & FAQs <Icon name="arrow" size={16} />
        </Link>
      </div>
    </section>
  );
}
