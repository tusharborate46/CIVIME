/** Line icons drawn to match the design: dark outline with a soft mint fill. */
interface IconProps {
  size?: number;
  className?: string;
}

const stroke = "#1d2925";
const fill = "#dfe9e4";

export function BuildingIcon({ size = 36, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
      <g stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
        <path d="M13 37V8.5l5-3 5 3V37" fill={fill} />
        <path d="M23 37V15h8v22" fill={fill} />
        <path d="M5.5 37V19H13v18" fill={fill} />
        <path d="M3 37.2h34" fill="none" />
        <path
          d="M16 12h1.4M19.4 12h1.4M16 17h1.4M19.4 17h1.4M16 22h1.4M19.4 22h1.4M16 27h1.4M19.4 27h1.4M16 32h1.4M19.4 32h1.4M26 20h2.5M26 25h2.5M26 30h2.5M8 24h2.5M8 29h2.5"
          fill="none"
        />
      </g>
    </svg>
  );
}

export function EngineerIcon({ size = 36, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
      <g stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
        {/* shoulders */}
        <path d="M6 37.5v-3.2c0-4.6 3.6-7.6 8.6-8.4h10.8c5 .8 8.6 3.8 8.6 8.4v3.2z" fill={fill} />
        <path d="M15.5 26l4.5 5 4.5-5" fill="none" />
        {/* face */}
        <path d="M13.2 15.5v2.2a6.8 6.8 0 0 0 13.6 0v-2.2" fill="#fff" />
        {/* hard hat */}
        <path d="M11.8 14.2a8.2 8.2 0 0 1 16.4 0z" fill={fill} />
        <path d="M10 15.4h20" fill="none" />
        <path d="M20 6v4M16.6 7.4v4M23.4 7.4v4" fill="none" />
      </g>
    </svg>
  );
}

export function StarIcon({ size = 30, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        d="M20 4.5l4.7 9.6 10.5 1.5-7.6 7.4 1.8 10.5L20 28.6l-9.4 4.9 1.8-10.5-7.6-7.4 10.5-1.5z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
