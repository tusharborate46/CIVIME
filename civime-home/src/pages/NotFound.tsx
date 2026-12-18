import { Link } from "react-router";
import { Icon } from "../components/Artwork";
import { shell, primaryButton } from "../styles/classes";
import { Heading } from "../components/Headings";

export function NotFound() {
  return (
    <section className={`${shell} py-14`}>
      <Heading tag="Page not found" title="This page isn’t on the plan.">
        <p>The address may have changed, or the sample listing may not exist.</p>
      </Heading>
      <Link to="/" className={`${primaryButton} mt-5`}>
        Back to Home <Icon name="arrow" size={16} />
      </Link>
    </section>
  );
}
