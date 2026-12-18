import { Link } from "react-router";

import { shell } from "../styles/classes";
import { Logo } from "./Logo";

export function Footer() {
  const groups = [
    {
      title: "Explore",
      links: [
        ["Projects", "/projects"],
        ["Engineers", "/engineers"],
      ],
    },
    {
      title: "CIVIME",
      links: [
        ["About Us", "/about"],
        ["Contact & FAQs", "/contact"],
      ],
    },
    {
      title: "Get Started",
      links: [
        ["Login", "/login"],
        ["Register as a Client", "/register?role=client"],
        ["Register as an Engineer", "/register?role=engineer"],
      ],
    },
  ];
  return (
    <footer className="border-t-4 border-bronze bg-forest text-white">
      <div className={`${shell} pt-10 pb-6 sm:pt-14`}>
        <div className="grid gap-6 min-[420px]:grid-cols-2 md:grid-cols-[1.55fr_1fr_1fr_1.2fr]">
          <div className="min-[420px]:col-span-2 md:col-span-1">
            <Logo className="footer-logo" />
            <p className="mt-2 font-editorial text-xl text-[#ecd6bc]">Build. Connect. Grow.</p>
            <p className="mt-2 max-w-[33ch] text-sm leading-relaxed">
              Project briefs and professional expertise, together in a civil engineering marketplace
              preview.
            </p>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="text-sm font-extrabold text-[#ffd0aa]">{g.title}</h2>
              <ul className="mt-2">
                {g.links.map(([name, href]) => (
                  <li key={href}>
                    <Link
                      className="inline-flex min-h-11 items-center text-sm hover:underline"
                      to={href}
                    >
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap justify-between gap-2 border-t border-[#718298] pt-4 text-sm">
          <p>© {new Date().getFullYear()} CIVIME</p>
          <p>Prototype · No live listings, accounts or messaging</p>
        </div>
      </div>
    </footer>
  );
}
