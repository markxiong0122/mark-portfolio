export type IconName =
  | "sidebar"
  | "view"
  | "trash"
  | "compose"
  | "checklist"
  | "share"
  | "more"
  | "search"
  | "sun"
  | "moon"
  | "folder"
  | "doc"
  | "tag"
  | "pin"
  | "chevron-left"
  | "globe"
  | "waveform";

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

/** SF Symbols-flavored stroke icons, drawn on a 20x20 grid. */
export function Icon({ name, size = 18, className }: IconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "sidebar":
      return (
        <svg {...common}>
          <rect x="2.5" y="3.5" width="15" height="13" rx="2.5" />
          <line x1="8" y1="3.5" x2="8" y2="16.5" />
        </svg>
      );
    case "view":
      return (
        <svg {...common}>
          <rect x="2.5" y="3.5" width="15" height="13" rx="2.5" />
          <line x1="10" y1="3.5" x2="10" y2="16.5" />
          <line x1="5.5" y1="7" x2="7" y2="7" />
          <line x1="12.5" y1="7" x2="15" y2="7" />
          <line x1="5.5" y1="13" x2="7" y2="13" />
          <line x1="12.5" y1="13" x2="15" y2="13" />
        </svg>
      );
    case "trash":
      return (
        <svg {...common}>
          <path d="M3.5 5.5h13" />
          <path d="M8 5V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1" />
          <path d="M5.5 5.5l.7 9.5a1.5 1.5 0 0 0 1.5 1.4h4.6a1.5 1.5 0 0 0 1.5-1.4l.7-9.5" />
          <line x1="8.5" y1="9" x2="8.7" y2="13.5" />
          <line x1="11.5" y1="9" x2="11.3" y2="13.5" />
        </svg>
      );
    case "compose":
      return (
        <svg {...common}>
          <path d="M9.5 4H5.5a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2H14a2 2 0 0 0 2-2v-4" />
          <path d="M13.9 3.4l2.7 2.7L9.2 13.5l-3.5.8.8-3.5 7.4-7.4z" />
        </svg>
      );
    case "checklist":
      return (
        <svg {...common}>
          <circle cx="6" cy="10" r="3.4" />
          <path d="M4.5 10l1.1 1.1L7.8 8.7" />
          <line x1="11.5" y1="7.5" x2="16.5" y2="7.5" />
          <line x1="11.5" y1="12.5" x2="16.5" y2="12.5" />
        </svg>
      );
    case "share":
      return (
        <svg {...common}>
          <path d="M10 12.5V3.5" />
          <path d="M7 6l3-3 3 3" />
          <path d="M6.5 8.5H5.5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-1" />
        </svg>
      );
    case "more":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.2" />
          <circle cx="6.8" cy="10" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="10" cy="10" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="13.2" cy="10" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="8.5" cy="8.5" r="5" />
          <line x1="12.4" y1="12.4" x2="16.5" y2="16.5" />
        </svg>
      );
    case "sun":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="3.6" />
          <path d="M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M15.3 4.7L14 6M6 14l-1.3 1.3" />
        </svg>
      );
    case "moon":
      return (
        <svg {...common}>
          <path d="M15.8 12.3A6.3 6.3 0 0 1 7.7 4.2a6.3 6.3 0 1 0 8.1 8.1z" />
        </svg>
      );
    case "folder":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M2.6 5.6c0-1.1.9-2 2-2h2.9c.5 0 1 .2 1.4.6l1 1h5.5c1.1 0 2 .9 2 2v5.2c0 1.1-.9 2-2 2H4.6c-1.1 0-2-.9-2-2V5.6z" />
        </svg>
      );
    case "doc":
      return (
        <svg {...common}>
          <rect x="4.5" y="3" width="11" height="14" rx="2" />
          <line x1="7" y1="7" x2="13" y2="7" />
          <line x1="7" y1="10" x2="13" y2="10" />
          <line x1="7" y1="13" x2="11" y2="13" />
        </svg>
      );
    case "tag":
      return (
        <svg {...common}>
          <path d="M8.2 4.5L6.5 15.5M13.5 4.5l-1.7 11M4.5 7.5h12M3.5 12.5h12" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M11.6 2.3c.3-.3.8-.3 1.1 0l5 5c.3.3.3.8 0 1.1l-.9.9c-.3.3-.8.3-1.1 0l-.3-.3-2.4 2.4c-.2.2-.3.5-.4.8l-.4 2.3c-.1.6-.8.8-1.3.4l-2-2-4 4-.7-.7 4-4-2-2c-.4-.4-.2-1.1.4-1.3l2.3-.4c.3 0 .6-.2.8-.4L12 7.6l-.3-.3c-.3-.3-.3-.8 0-1.1l.9-.9z" />
        </svg>
      );
    case "chevron-left":
      return (
        <svg {...common} strokeWidth={2}>
          <path d="M12.5 4.5L6.8 10l5.7 5.5" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.2" />
          <ellipse cx="10" cy="10" rx="3.2" ry="7.2" />
          <path d="M3 8h14M3 12h14" />
        </svg>
      );
    case "waveform":
      return (
        <svg {...common} strokeWidth={1.8}>
          <path d="M3 8.5v3M6.2 6v8M9.4 3.5v13M12.6 7v6M15.8 9v2" />
        </svg>
      );
  }
}
