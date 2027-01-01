import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function SearchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <circle cx="10.8" cy="10.8" r="6.4" />
      <path d="m15.5 15.5 4.2 4.2" />
    </svg>
  );
}

export function BagIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M5.5 8.5h13l-1 11h-11z" />
      <path d="M9 9V6.8a3 3 0 0 1 6 0V9" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M4 12h15M14 7l5 5-5 5" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="m5 12.5 4.3 4.3L19 7" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.6V12l3 2" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M12 3.4l2.5 5.4 5.9.7-4.4 4 1.2 5.8L12 16.4l-5.2 2.9 1.2-5.8-4.4-4 5.9-.7L12 3.4Z" />
    </svg>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M12 20s-7.2-4.6-9-9c-1.1-2.7.8-5.8 3.8-5.8 2 0 3.6 1.1 4.4 2.7h1.6c.8-1.6 2.4-2.7 4.4-2.7 3 0 4.9 3.1 3.8 5.8-1.8 4.4-9 9-9 9Z" />
    </svg>
  );
}

export function LeafIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M5 19c0-8 4-13 14-14 1 10-4 14-11 14" />
      <path d="M5 19c2-5 5-8 10-10" />
    </svg>
  );
}

export function CupIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M5 10h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-5Z" />
      <path d="M16 11h1.6a2.4 2.4 0 0 1 0 4.8H16" />
      <path d="M8.5 3.5c-.8 1.2-.8 2.1 0 3.3M12 3.5c-.8 1.2-.8 2.1 0 3.3" />
    </svg>
  );
}

export function BowlIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M4 12h16a8 8 0 0 1-16 0Z" />
      <path d="M9 8c0-1.6 1.3-1.8 1.3-3.2M13.5 8c0-1.6 1.3-1.8 1.3-3.2" />
    </svg>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a7.8 7.8 0 1 0 9.7 9.7Z" />
    </svg>
  );
}

export function GrainIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M12 21c0-6 0-9-4.5-12C5 10.5 6 15 12 21Z" />
      <path d="M12 21c0-6 0-9 4.5-12C19 10.5 18 15 12 21Z" />
      <path d="M12 21c-1.8-4.5-1.8-8 0-12 1.8 4 1.8 7.5 0 12Z" />
    </svg>
  );
}

export function DonutIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" />
      <path d="M14.8 12a2.8 2.8 0 1 1-5.6 0 2.8 2.8 0 0 1 5.6 0Z" />
      <path d="M8.5 6.5c1 .8 1.4 1.6 1.3 2.8M13 5.4c.4 1.2.3 2-.3 3" />
    </svg>
  );
}

export function BoxIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M4.5 8 12 4l7.5 4v8L12 20l-7.5-4V8Z" />
      <path d="M4.5 8 12 12l7.5-4M12 12v8" />
    </svg>
  );
}

export function BikeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <circle cx="5.8" cy="16.8" r="3" />
      <circle cx="18.2" cy="16.8" r="3" />
      <path d="M8.8 16.8h6.4M5.8 16.8 9 9h3.5M15 9l2.4 6.2M12.5 9h4" />
      <path d="m14 6 1.6 3" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M6.8 3.8h3l1.4 4-2 1.4a12 12 0 0 0 5.6 5.6l1.4-2 4 1.4v3a1.8 1.8 0 0 1-2 1.8C10.6 18.6 5.4 13.4 5 5.8a1.8 1.8 0 0 1 1.8-2Z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <rect x="4" y="6" width="16" height="12" rx="2.4" />
      <path d="m5 8 7 5.4L19 8" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M12 21c-4.2-4-6.4-7.3-6.4-10a6.4 6.4 0 0 1 12.8 0c0 2.7-2.2 6-6.4 10Z" />
      <circle cx="12" cy="10.6" r="2.4" />
    </svg>
  );
}

export function MenuBarsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M4 8h16M4 14.5h16" />
    </svg>
  );
}

export function LogoMark({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  const bg = inverted ? "#ffffff" : "#181816";
  const ink = inverted ? "#181816" : "#ffffff";
  return (
    <svg className={className} viewBox="0 0 40 40" role="img" aria-label="Food Corner">
      <rect width="40" height="40" rx="12" fill={bg} />
      <g fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.5 19.5h19a9.5 9.5 0 0 1-19 0Z" />
        <path d="M14 15.5c-.9-1.3-.9-2.4 0-3.7M20 15.5c-.9-1.3-.9-2.4 0-3.7M26 15.5c-.9-1.3-.9-2.4 0-3.7" />
      </g>
    </svg>
  );
}

export function SocialIcon({ name }: { name: "facebook" | "twitter" | "instagram" }) {
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...base}>
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <circle cx="12" cy="12" r="3.5" />
        <path d="M17.3 6.8h.01" />
      </svg>
    );
  }
  if (name === "twitter") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M19.8 7.1v.5c0 5.1-3.9 11-11 11-2.2 0-4.2-.6-5.8-1.7h.9c1.8 0 3.4-.6 4.7-1.6a3.9 3.9 0 0 1-3.6-2.7c.5.1 1.1.1 1.7-.1a3.9 3.9 0 0 1-3.1-3.8c.5.3 1.1.5 1.8.5A3.9 3.9 0 0 1 4.2 4a11 11 0 0 0 8 4.1 3.9 3.9 0 0 1 6.6-3.5c.8-.2 1.6-.5 2.3-.9-.3.9-.9 1.6-1.6 2.1.7-.1 1.4-.3 2.1-.6-.3.7-.9 1.4-1.8 1.9Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M13.7 21v-8h2.8l.4-3.2h-3.2V7.7c0-.9.3-1.6 1.7-1.6H17V3.2c-.3 0-1.3-.2-2.4-.2-2.4 0-4.1 1.5-4.1 4.2v2.6H7.8V13h2.7v8h3.2Z" />
    </svg>
  );
}
