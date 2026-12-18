import { projects, categories, specialties, cities } from "../data/catalog";
import { Icon, type IconName } from "../components/Artwork";
import { shell, surface } from "../styles/classes";

const catalogFigures = [
  { icon: "folder", value: projects.length, label: "Illustrative Projects" },
  { icon: "building", value: categories.length, label: "Project Categories" },
  { icon: "people", value: specialties.length, label: "Specializations" },
  { icon: "pin", value: cities.length, label: "Example Locations" },
] satisfies { icon: IconName; value: number; label: string }[];

export function CatalogStatistics() {
  return (
    <section
      aria-label="Preview catalog at a glance"
      className={`${shell} ${surface} border-t-2 border-t-bronze px-3 py-2 sm:px-5`}
    >
      <dl className="grid grid-cols-2 md:grid-cols-4">
        {catalogFigures.map(({ icon, value, label }, i) => (
          <div
            key={label}
            className={`flex min-w-0 flex-col items-start gap-2.5 p-3.5 sm:flex-row sm:items-center sm:gap-3 sm:p-5 md:flex-col md:items-start lg:flex-row lg:items-center xl:gap-4 xl:px-7 ${i % 2 ? "border-l border-[#e7d6c8]" : i === 2 ? "md:border-l md:border-[#e7d6c8]" : ""} ${i > 1 ? "border-t border-[#e7d6c8] md:border-t-0" : ""}`}
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-[13px] border border-[#f2d9c3] bg-[#ffead8]/80 text-[#a63b0d] xl:size-12">
              <Icon name={icon} size={21} />
            </span>
            <div className="flex min-w-0 flex-col gap-1">
              <dt className="text-sm leading-snug font-medium text-charcoal">{label}</dt>
              <dd className="order-first font-editorial text-[clamp(2rem,3.5vw,3.2rem)] leading-none tracking-tight text-forest">
                {value}
              </dd>
            </div>
          </div>
        ))}
      </dl>
      <p className="flex items-center justify-center gap-2.5 border-t border-rule px-2 pt-3 pb-1.5 text-sm leading-snug text-[#53483e] sm:justify-start sm:px-3">
        <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-copper" />
        Counts reflect the sample catalog.
      </p>
    </section>
  );
}
