import logo from "../assets/civime-logo.png";

export function Logo({ className = "", height = 34 }: { className?: string; height?: number }) {
  return (
    <a href="#top" className={`logo ${className}`} aria-label="CIVIME home">
      <img src={logo} alt="CIVIME" style={{ height }} />
    </a>
  );
}
