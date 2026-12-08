import { useId } from "react";

interface BlueprintArtProps {
  motif: "bridge" | "grid" | "contour" | "tower" | "truss" | "road" | "soil" | "hydro" | "dam";
  accent?: string;
}

export function BlueprintArt({ motif, accent = "#c9df9a" }: BlueprintArtProps) {
  const gradId = useId();

  switch (motif) {
    case "bridge":
      return (
        <svg viewBox="0 0 420 220" className="blueprint-svg" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
              <stop offset="100%" stopColor={accent} stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d="M0 175 Q210 155 420 175 L420 220 L0 220 Z" fill={`url(#${gradId})`} />
          <line x1="20" y1="150" x2="400" y2="150" stroke="#efeadf" strokeWidth="3" />
          <line x1="125" y1="45" x2="125" y2="185" stroke={accent} strokeWidth="5" />
          <line x1="295" y1="45" x2="295" y2="185" stroke={accent} strokeWidth="5" />
          {[55, 80, 105, 145, 170, 195].map((x, i) => (
            <line
              key={`l-${i}`}
              x1="125"
              y1="52"
              x2={x}
              y2="150"
              stroke="#efeadf"
              strokeOpacity="0.55"
              strokeWidth="1.4"
            />
          ))}
          {[225, 250, 275, 315, 340, 365].map((x, i) => (
            <line
              key={`r-${i}`}
              x1="295"
              y1="52"
              x2={x}
              y2="150"
              stroke="#efeadf"
              strokeOpacity="0.55"
              strokeWidth="1.4"
            />
          ))}
          <circle cx="125" cy="45" r="5" fill="#f26b21" />
          <circle cx="295" cy="45" r="5" fill="#f26b21" />
        </svg>
      );
    case "contour":
      return (
        <svg viewBox="0 0 420 220" className="blueprint-svg" aria-hidden="true">
          {[18, 34, 52, 72, 94, 118].map((r, i) => (
            <ellipse
              key={i}
              cx="220"
              cy="115"
              rx={r * 1.45}
              ry={r * 0.72}
              fill="none"
              stroke={i % 2 === 0 ? accent : "#efeadf"}
              strokeOpacity={0.7 - i * 0.08}
              strokeWidth="1.6"
              transform={`rotate(-12 220 115)`}
            />
          ))}
          <line x1="40" y1="115" x2="380" y2="115" stroke="#f26b21" strokeDasharray="4 4" strokeWidth="1.2" />
          <circle cx="220" cy="115" r="5" fill="#f26b21" />
        </svg>
      );
    case "tower":
      return (
        <svg viewBox="0 0 420 220" className="blueprint-svg" aria-hidden="true">
          <g stroke="#efeadf" strokeOpacity="0.2" strokeWidth="1">
            {[60, 100, 140, 180].map((y) => (
              <line key={y} x1="40" y1={y} x2="380" y2={y} />
            ))}
          </g>
          <rect x="135" y="34" width="66" height="156" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="2" />
          <rect x="208" y="64" width="76" height="126" fill="#efeadf" fillOpacity="0.1" stroke="#efeadf" strokeWidth="2" />
          <line x1="168" y1="18" x2="168" y2="34" stroke="#f26b21" strokeWidth="3" />
          {[55, 80, 105, 130, 155].map((y) => (
            <line key={y} x1="145" y1={y} x2="191" y2={y} stroke={accent} strokeOpacity="0.65" strokeWidth="1.5" />
          ))}
        </svg>
      );
    case "truss":
      return (
        <svg viewBox="0 0 420 220" className="blueprint-svg" aria-hidden="true">
          <path
            d="M40 155 L110 75 L180 155 L250 75 L320 155 L380 85"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
          />
          <line x1="40" y1="155" x2="380" y2="155" stroke="#efeadf" strokeWidth="2.5" />
          <line x1="110" y1="75" x2="380" y2="75" stroke="#efeadf" strokeOpacity="0.65" strokeWidth="2" />
          {[110, 180, 250, 320].map((x) => (
            <circle key={x} cx={x} cy={x === 110 || x === 250 ? 75 : 155} r="4.5" fill="#f26b21" />
          ))}
        </svg>
      );
    case "soil":
      return (
        <svg viewBox="0 0 420 220" className="blueprint-svg" aria-hidden="true">
          <path d="M20 75 Q140 60 260 80 T400 72 L400 200 L20 200 Z" fill={accent} fillOpacity="0.14" />
          <path d="M20 115 Q160 130 280 108 T400 118 L400 200 L20 200 Z" fill="#efeadf" fillOpacity="0.1" />
          <path d="M20 155 Q130 145 250 164 T400 150 L400 200 L20 200 Z" fill="#f26b21" fillOpacity="0.2" />
          <rect x="195" y="40" width="30" height="145" rx="4" fill="#efeadf" fillOpacity="0.85" />
          <line x1="160" y1="40" x2="260" y2="40" stroke={accent} strokeWidth="4" />
        </svg>
      );
    case "hydro":
    case "dam":
      return (
        <svg viewBox="0 0 420 220" className="blueprint-svg" aria-hidden="true">
          <path d="M20 120 Q90 108 165 120 L165 190 L20 190 Z" fill={accent} fillOpacity="0.28" />
          <polygon points="165,65 220,65 270,190 165,190" fill="#efeadf" fillOpacity="0.85" />
          <path d="M245 135 Q310 150 400 135" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="6 4" />
          <path d="M255 162 Q325 174 400 162" fill="none" stroke="#f26b21" strokeWidth="2" />
        </svg>
      );
    case "road":
      return (
        <svg viewBox="0 0 420 220" className="blueprint-svg" aria-hidden="true">
          <path d="M40 190 Q170 95 380 45" fill="none" stroke="#efeadf" strokeOpacity="0.8" strokeWidth="26" strokeLinecap="round" />
          <path d="M40 190 Q170 95 380 45" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="10 8" />
          <path d="M60 55 Q210 135 375 180" fill="none" stroke="#f26b21" strokeOpacity="0.65" strokeWidth="14" strokeLinecap="round" />
        </svg>
      );
    case "grid":
    default:
      return (
        <svg viewBox="0 0 420 220" className="blueprint-svg" aria-hidden="true">
          <g stroke={accent} strokeOpacity="0.35" strokeWidth="1.2">
            {[60, 120, 180, 240, 300, 360].map((x) => (
              <line key={x} x1={x} y1="30" x2={x} y2="190" />
            ))}
            {[50, 90, 130, 170].map((y) => (
              <line key={y} x1="40" y1={y} x2="380" y2={y} />
            ))}
          </g>
          <rect x="120" y="50" width="120" height="80" fill={accent} fillOpacity="0.22" stroke="#efeadf" strokeWidth="2" />
          <rect x="180" y="90" width="120" height="80" fill="#f26b21" fillOpacity="0.22" stroke="#f26b21" strokeWidth="2" />
        </svg>
      );
  }
}
