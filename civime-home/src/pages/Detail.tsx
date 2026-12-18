import { Link, useParams } from "react-router";
import { projects, engineers, budgets } from "../data/catalog";
import { Icon, Photo } from "../components/Artwork";
import { shell, surface, primaryButton, muted, sectionTitle } from "../styles/classes";
import { Heading } from "../components/Headings";
import { ProfileImage, locationName } from "../components/DirectoryCards";
import { NotFound } from "./NotFound";

export function Detail({ people = false }: { people?: boolean }) {
  const { id } = useParams();
  const project = people ? undefined : projects.find((project) => project.id === id);
  const engineer = people ? engineers.find((engineer) => engineer.id === id) : undefined;
  if (!project && !engineer) return <NotFound />;
  const directory = people ? "/engineers" : "/projects";
  return (
    <section className={`${shell} py-8 sm:py-12`}>
      <Link
        to={directory}
        className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold hover:underline"
      >
        <Icon name="left" size={16} />
        Back to {people ? "engineers" : "projects"}
      </Link>
      <Heading
        tag={
          project ? `${project.category} / Illustrative project` : `${engineer?.role} / Sample profile`
        }
        title={project?.title ?? engineer!.name}
      >
        <p className="flex items-center gap-2">
          <Icon name="pin" size={17} />
          {locationName(project?.location ?? engineer!.location)}
        </p>
      </Heading>
      <div
        className={`mt-7 grid items-start gap-6 ${people ? "lg:grid-cols-[1.2fr_1fr]" : "lg:grid-cols-[1.65fr_1fr]"}`}
      >
        <div className="grid gap-6">
          {project ? (
            <Photo
              name={project.image}
              alt={`Illustrative concept for ${project.title}`}
              eager
              className="aspect-[1.7] w-full rounded-2xl object-cover"
            />
          ) : (
            <ProfileImage
              engineer={engineer!}
              className="aspect-[1.7] w-full rounded-2xl object-cover object-[50%_22%]"
            />
          )}
          <div className={`${surface} p-6`}>
            <h2 className={sectionTitle}>{project ? "Project overview" : "Profile introduction"}</h2>
            <p className={`mt-3 leading-relaxed ${muted}`}>{project?.detail ?? engineer!.detail}</p>
          </div>
          <figure className={`${surface} overflow-hidden`}>
            <Photo
              name={project?.gallery ?? engineer!.portfolio}
              alt={
                project ? "Supplementary architectural reference" : "Illustrative portfolio reference"
              }
              className="aspect-[2] w-full object-cover"
            />
            <figcaption className="p-4 text-sm font-semibold">
              {project
                ? "Supplementary design reference"
                : "Example portfolio image · Not work attributed to a real person"}
            </figcaption>
          </figure>
        </div>
        <aside
          className={`${surface} border-t-2 border-t-bronze p-6 lg:sticky lg:top-[calc(var(--header-height)+1rem)]`}
        >
          <h2 className={sectionTitle}>{project ? "Project brief" : "Specialization & skills"}</h2>
          <dl className="mt-4 space-y-3 text-sm">
            {(project
              ? [
                  ["Scope", project.meta],
                  ["Type", project.type],
                  ["Indicative budget", budgets[project.budget]],
                  ["Listing status", "Not an active listing"],
                ]
              : [
                  ["Specialization", engineer!.role],
                  ["Qualifications", "Not provided for this sample"],
                  ["Availability", "Not available for hire"],
                ]
            ).map(([name, value]) => (
              <div key={name} className="border-b border-[#e9dbcf] pb-3">
                <dt className="font-bold">{name}</dt>
                <dd className={`mt-1 ${muted}`}>{value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-5 font-extrabold">{project ? "Example requirements" : "Example skills"}</h3>
          <ul className="my-3 grid gap-2">
            {(project?.requirements ?? engineer!.skills).map((s) => (
              <li className="flex gap-2 text-sm" key={s}>
                <Icon name="check" size={16} className="text-[#913b11]" />
                {s}
              </li>
            ))}
          </ul>
          <Link
            className={`${primaryButton} mt-3`}
            to={engineer ? `/contact?engineer=${engineer.id}` : "/engineers"}
          >
            {engineer ? "Preview an Inquiry" : "Find Relevant Expertise"} <Icon name="arrow" size={16} />
          </Link>
        </aside>
      </div>
    </section>
  );
}
