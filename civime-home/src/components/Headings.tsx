import { type ReactNode } from "react";
import { Blueprint, Photo } from "./Artwork";
import { shell, muted } from "../styles/classes";

export function SectionHeader({
  eyebrow,
  title,
  extra,
}: {
  eyebrow: string;
  title: string;
  extra?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div>
        <p className="mb-2 flex items-center gap-2.5 text-sm font-bold tracking-[.085em] text-copper uppercase">
          <span aria-hidden="true" className="h-px w-5 bg-bronze" />
          {eyebrow}
        </p>
        <h2 className="font-editorial text-[clamp(1.85rem,3.2vw,3.2rem)] leading-[1.04] tracking-tight text-forest">
          {title}
        </h2>
      </div>
      {extra}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 flex items-center gap-2 text-sm font-extrabold tracking-[.12em] text-[#913b11] uppercase">
      <span aria-hidden="true" className="h-0.5 w-6 bg-[#f47716]" />
      {children}
    </p>
  );
}

export function Heading({ tag, title, children }: { tag: string; title: string; children: ReactNode }) {
  return (
    <>
      <Eyebrow>{tag}</Eyebrow>
      <h1 className="max-w-[17ch] font-editorial text-[clamp(2.65rem,5.5vw,5.25rem)] leading-[.98] tracking-[-.035em] text-forest">
        {title}
      </h1>
      <div className={`mt-5 max-w-[57ch] text-base leading-relaxed ${muted}`}>{children}</div>
    </>
  );
}

export function Intro({
  tag,
  title,
  image,
  imageAlt = "Illustrative architectural study",
  imagePosition = "",
  children,
  kicker,
  composition = "split",
}: {
  tag: string;
  title: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  children: ReactNode;
  kicker?: ReactNode;
  composition?: "split" | "panorama" | "editorial";
}) {
  const panoramic = composition === "panorama";
  if (panoramic && image)
    return (
      <section className="relative isolate bg-forest pt-5 pb-12 sm:pt-7 sm:pb-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_0%,#b9956c32,transparent_62%),linear-gradient(155deg,#f5f2eb0a,transparent_50%,#292b2752)]"
        />
        <div
          className={`${shell} relative grid gap-4 sm:gap-5 md:min-h-[410px] md:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] md:items-center lg:min-h-[485px]`}
        >
          <div className="relative z-10 rounded-[20px] border border-white/22 bg-forest/90 bg-[linear-gradient(145deg,#f5f2eb14,transparent_52%,#292b2726)] p-5 shadow-[0_18px_44px_#292b274d,inset_0_1px_0_#ffffff24] backdrop-blur-[8px] sm:p-7 md:my-6 md:-mr-14 lg:-mr-20 lg:p-10 [&>div]:text-ivory [&>h1]:text-white [&>p]:text-[#ecd6bc]">
            <Heading tag={tag} title={title}>
              {children}
            </Heading>
            {kicker && <div className="mt-5">{kicker}</div>}
          </div>
          <div className="relative min-h-0 overflow-hidden rounded-[22px] border border-white/35 bg-ivory shadow-[0_16px_36px_#292b274d] md:h-full">
            <Photo
              name={image}
              alt={imageAlt}
              eager
              className={`aspect-[1.8] w-full object-cover md:absolute md:inset-0 md:h-full ${imagePosition}`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1 rounded-[17px] border border-white/35 shadow-[inset_0_0_24px_#203b3029]"
            />
          </div>
        </div>
      </section>
    );
  const editorial = composition === "editorial";
  return (
    <section
      className={`relative isolate border-b border-rule ${editorial ? "bg-[linear-gradient(120deg,#ebe1d2,#f5f2eb_67%)]" : "bg-[radial-gradient(ellipse_at_76%_5%,#b9956c35,transparent_62%),linear-gradient(160deg,#f5f2eb,#e8e9df)]"}`}
    >
      <div
        className={`${shell} grid items-center gap-5 py-7 sm:gap-8 sm:py-11 lg:gap-12 ${editorial ? "md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]" : "md:grid-cols-[minmax(0,.92fr)_minmax(0,1.08fr)]"}`}
      >
        <div
          className={`relative isolate min-w-0 overflow-hidden border-l border-bronze py-5 pl-5 sm:pl-7 lg:py-8 lg:pl-9 [&>h1]:text-[clamp(2.25rem,5.35vw,5.15rem)] ${editorial ? "md:col-start-2 md:row-start-1" : ""}`}
        >
          <Blueprint className="pointer-events-none absolute right-0 bottom-0 -z-10 hidden w-[43%] text-bronze/25 lg:block" />
          <Heading tag={tag} title={title}>
            {children}
          </Heading>
          {kicker && (
            <div className="mt-5 [&>span]:border-white/90 [&>span]:bg-linen/85 [&>span]:shadow-paper [&>span]:backdrop-blur-sm">
              {kicker}
            </div>
          )}
        </div>
        {image && (
          <div
            className={`relative rounded-[22px] border border-white/80 bg-linen/60 p-1.5 shadow-[0_20px_36px_-23px_#203b3061] sm:p-2 ${editorial ? "md:col-start-1 md:row-start-1" : ""}`}
          >
            <Photo
              name={image}
              alt={imageAlt}
              eager
              className={`h-auto w-full rounded-[15px] ${imagePosition}`}
            />
          </div>
        )}
      </div>
    </section>
  );
}
