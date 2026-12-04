import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/*
  Shared defaults for every icon:
  - 1em size: the icon matches the font size of the text next to it
    (override with a class such as "size-4")
  - currentColor: the icon takes the text color of its parent
  - aria-hidden: icons sit next to a text label or inside a labelled
    button, so screen readers should skip them
  Props are spread last, so anything passed in wins.
*/
const defaults = {
  width: "1em",
  height: "1em",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

// Outline icons (paths from Lucide, ISC license)
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function MenuIcon(props: IconProps) {
  return (
    <svg {...defaults} {...stroke} {...props}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...defaults} {...stroke} {...props}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function ExternalLinkIcon(props: IconProps) {
  return (
    <svg {...defaults} {...stroke} {...props}>
      <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

export function TestsIcon(props: IconProps) {
  return (
    <svg {...defaults} {...stroke} {...props}>
      <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2M6.453 15h11.094M8.5 2h7" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...defaults} {...stroke} {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

// Personal "iU" monogram, same shape as public/favicon.svg.
// Not square (45:79), so it has its own viewBox. Set both sizes in that ratio,
// e.g. "h-6 w-3.5" (24 × 14 px); "w-auto" doesn't shrink an inline SVG.
export function LogoIcon(props: IconProps) {
  return (
    <svg {...defaults} viewBox="0 0 45 79" fill="currentColor" {...props}>
      <path d="M33.5247 22.5H45V58.5195C45 62.5638 44.0548 66.1025 42.1643 69.1358C40.2915 72.169 37.6679 74.5342 34.2933 76.2313C30.9187 77.9104 26.9876 78.75 22.5 78.75C17.9947 78.75 14.0548 77.9104 10.6802 76.2313C7.30566 74.5342 4.68198 72.169 2.80919 69.1358C0.936396 66.1025 0 62.5638 0 58.5195V22.5H11.4753V57.5174C11.4753 59.6299 11.9258 61.5076 12.8269 63.1506C13.7456 64.7936 15.0353 66.0845 16.6961 67.0233C18.3569 67.9622 20.2915 68.4316 22.5 68.4316C24.7262 68.4316 26.6608 67.9622 28.3039 67.0233C29.9647 66.0845 31.2456 64.7936 32.1466 63.1506C33.0654 61.5076 33.5247 59.6299 33.5247 57.5174V22.5Z" />
      <path d="M16.875 16.875H28.125V60.875H16.875V16.875Z" />
      <circle cx="22.5" cy="5.625" r="5.625" />
    </svg>
  );
}

// Brand icons (filled)
export function GitHubIcon(props: IconProps) {
  return (
    <svg {...defaults} fill="currentColor" {...props}>
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.575.106.785-.25.785-.556 0-.274-.01-1-.015-1.965-3.196.695-3.872-1.54-3.872-1.54-.523-1.33-1.278-1.684-1.278-1.684-1.045-.714.08-.7.08-.7 1.155.082 1.763 1.187 1.763 1.187 1.027 1.76 2.695 1.252 3.35.957.104-.744.402-1.252.732-1.54-2.552-.29-5.236-1.276-5.236-5.68 0-1.255.448-2.28 1.183-3.084-.119-.29-.513-1.46.112-3.043 0 0 .965-.31 3.163 1.178a10.98 10.98 0 0 1 2.88-.388c.977.004 1.962.132 2.88.388 2.196-1.488 3.16-1.178 3.16-1.178.627 1.583.233 2.753.114 3.043.737.804 1.182 1.83 1.182 3.084 0 4.415-2.688 5.386-5.248 5.67.413.356.78 1.057.78 2.13 0 1.54-.014 2.78-.014 3.158 0 .308.207.667.79.554A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg {...defaults} fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
