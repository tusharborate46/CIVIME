import { useState } from "react";
const paths = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  left: "m15 5-7 7 7 7",
  right: "m9 5 7 7-7 7",
  search: "M21 21l-4.5-4.5M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
  building: "M2 22h20M5 22V9l4-2v15m0-17 4-2 4 2v17m0-13 3 2v11M12 7v2m2-2v2m-2 3v2m2-2v2m-2 3v2m2-2v2",
  helmet:
    "M3 22v-3c0-2 3-4 6-5m12 8v-3c0-2-3-4-6-5M3 22h18M8 16l4 6 4-6M7 9v2a5 5 0 0 0 10 0V9M4 9h16M6 9a6 6 0 0 1 12 0M10 7V3h4v4",
  people:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-1-11a4 4 0 0 1 0 8M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  star: "m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
  folder: "M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
  clipboard:
    "M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 5V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1ZM8 12h8m-8 4h6",
  heart:
    "M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.6 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z",
  home: "m2 11 10-8 10 8M5 10v11h5v-7h4v7h5V10",
  check: "m5 12 4 4L19 6",
  close: "m6 6 12 12M18 6 6 18",
  menu: "M3 6h18M3 12h18M3 18h18",
  play: "m9 5 11 7-11 7z",
  linkedin: "M5 9v11m0-16v.1M10 20V9m0 5a4 4 0 0 1 8 0v6",
  instagram:
    "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm9 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm2-5h.01",
  youtube: "M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm7 2 5 3-5 3z",
};
export type IconName = keyof typeof paths;

export function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={name === "play" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Photo({
  name,
  alt,
  className = "",
  eager = false,
}: {
  name: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState("");
  return failed === name ? (
    <div
      role="img"
      aria-label={`${alt || "Decorative image"} unavailable`}
      className={`grid place-items-center bg-[#f2e3d5] text-[#815437] ${className}`}
    >
      <Icon name="building" size={36} />
      <span className="sr-only">Image unavailable</span>
    </div>
  ) : (
    <img
      src={`/civime/${name}.webp`}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      onError={() => setFailed(name)}
    />
  );
}

export function Blueprint({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 460 180"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
    >
      <path d="M0 170h460M25 170v-40l36-15 34 13v42m-34-55v55m34 0V93l46-19 34 15v81m-34-96v96m34 0V57l52-27 43 21v119m-43-140v140m43 0v-51l34-15 25 12v54m-25-66v66m25 0V70l42-23 50 26v97m-50-123v123m50 0v-46l23-10 16 8m-16-8v56" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
        <path
          key={n}
          transform={`translate(0 ${n * 12})`}
          d="m181 66 40-20m13-1 30 15m71 21 30-16m12 0 38 18"
        />
      ))}
      {[0, 1, 2, 3, 4].map((n) => (
        <path key={n} transform={`translate(0 ${n * 12})`} d="m101 103 34-15m12 1 22 10" />
      ))}
    </svg>
  );
}
