import { Link } from "react-router";
import logo from "../assets/civime-logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`logo ${className}`} aria-label="CIVIME home">
      <img src={logo} alt="CIVIME" width="812" height="329" />
    </Link>
  );
}
