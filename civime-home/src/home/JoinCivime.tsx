import { Link } from "react-router";

import { Blueprint, Icon } from "../components/Artwork";
import { shell, primaryButton, outlineButton } from "../styles/classes";

export function JoinCivime() {
  return (
    <section
      className={`${shell} relative isolate mt-8 flex flex-wrap items-center justify-between gap-5 overflow-hidden rounded-[18px] border border-[#d4b896] bg-[#e9dac7] px-6 py-8 text-forest sm:px-10`}
    >
      <Blueprint className="pointer-events-none absolute top-0 -right-14 -z-10 h-[180%] w-[50%] text-forest/20" />
      <div>
        <h2 className="font-editorial text-[clamp(1.8rem,3.4vw,3rem)] leading-tight tracking-tight">
          Your Next Project Starts Here.
        </h2>
        <p className="mt-1 text-sm font-semibold">
          Explore the expertise you might need, or preview how to join CIVIME.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link className={primaryButton} to="/engineers">
          Find an Engineer <Icon name="arrow" size={16} />
        </Link>
        <Link className={outlineButton} to="/register">
          Join CIVIME <Icon name="arrow" size={16} />
        </Link>
      </div>
    </section>
  );
}
