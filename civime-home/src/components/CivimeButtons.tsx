import { ReactNode } from "react";
import { Magnet } from "./motion/Magnet";

interface PillButtonProps {
  href?: string;
  label?: string;
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function ContactButton({
  href = "#explore",
  label = "Start a Project",
  icon,
  className = "",
  onClick,
}: PillButtonProps) {
  return (
    <Magnet
      padding={150}
      strength={3}
      activeTransition="transform 0.3s ease-out"
      inactiveTransition="transform 0.6s ease-in-out"
    >
      <a
        href={href}
        onClick={onClick}
        className={`civime-contact-btn ${className}`.trim()}
      >
        <span>{label}</span>
        {icon}
      </a>
    </Magnet>
  );
}

export function LiveProjectButton({
  href = "#how",
  label = "View Project",
  icon,
  className = "",
  onClick,
}: PillButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`civime-ghost-btn ${className}`.trim()}
    >
      <span>{label}</span>
      {icon}
    </a>
  );
}

