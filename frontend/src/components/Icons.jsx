// Small inline SVG icons. They use currentColor so CSS can recolor them.
const base = { "aria-hidden": true, focusable: false };

/** The LSAC "iT" mark (from design/desktop/logo.svg). `ring` = show the faint circle. */
export function ItLogo({ color = "currentColor", ring = true, ...props }) {
  return (
    <svg viewBox="0 0 251 276" fill="none" {...base} {...props}>
      {ring && (
        <path
          opacity="0.4"
          d="M202.736 101.519C202.736 156.112 158.48 200.369 103.886 200.369C49.2925 200.369 5.03564 156.112 5.03564 101.519C5.03564 46.925 49.2925 2.66821 103.886 2.66821C158.48 2.66821 202.736 46.925 202.736 101.519Z"
          strokeWidth="4"
          stroke={color === "currentColor" ? "currentColor" : "black"}
        />
      )}
      <path d="M7.04391 124.191C-3.77392 70.6853 29.2626 15.754 82.7687 5.00098" strokeWidth="10" strokeLinecap="round" stroke={color} />
      <path d="M250.996 39.9802H55.6924V80.1422H250.996V39.9802Z" fill={color} />
      <path d="M102.073 110.587H55.6924V275.121H102.073V110.587Z" fill={color} />
      <path d="M176.113 80.1416H129.733V275.186H176.113V80.1416Z" fill={color} />
    </svg>
  );
}

export const PlayIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" {...base} {...p}>
    <path d="M7 4.5v15l12-7.5-12-7.5Z" />
  </svg>
);

export const PlaySmall = (p) => (
  <svg viewBox="0 0 10 10" fill="currentColor" {...base} {...p}>
    <path d="M2 1v8l7-4-7-4Z" />
  </svg>
);

/** Like icon. Filled orange when liked, outline when not (design: "Cu like" / "Fără like"). */
export const LikeIcon = ({ filled, ...p }) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path
      d="M12 21.5c-.3 0-.6-.1-.8-.3C6.6 17.2 3 13.9 3 9.6 3 6.5 5.4 4 8.4 4c1.5 0 2.8.6 3.6 1.7C12.8 4.6 14.1 4 15.6 4 18.6 4 21 6.5 21 9.6c0 4.3-3.6 7.6-8.2 11.6-.2.2-.5.3-.8.3Z"
      fill={filled ? "var(--like)" : "none"}
      stroke={filled ? "#b86e00" : "currentColor"}
      strokeWidth="1.6"
    />
  </svg>
);

export const CloseIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...base} {...p}>
    <path d="M4 4l16 16M20 4 4 20" />
  </svg>
);

export const FilterIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...base} {...p}>
    <path d="M3 4h18l-7 8.5V19l-4 2v-8.5L3 4Z" />
  </svg>
);

export const SearchIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...base} {...p}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.5 15.5 5 5" />
  </svg>
);

export const DotsIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...base} {...p}>
    <circle cx="12" cy="5" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="12" cy="19" r="2" />
  </svg>
);

export const CameraIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...base} {...p}>
    <rect x="3" y="6.5" width="18" height="13" rx="3" />
    <path d="M8.5 6.5 10 4h4l1.5 2.5" />
    <circle cx="12" cy="13" r="3.5" />
  </svg>
);

export const ChevronLeft = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...base} {...p}>
    <path d="M15 4 7 12l8 8" />
  </svg>
);

export const ChevronRight = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...base} {...p}>
    <path d="m9 4 8 8-8 8" />
  </svg>
);

export const ChevronDown = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...base} {...p}>
    <path d="m5 9 7 7 7-7" />
  </svg>
);

export const PaperclipIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...base} {...p}>
    <path d="M20 11.5 12.2 19.3a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8" />
  </svg>
);

export const MenuIcon = (p) => (
  <svg viewBox="0 0 36 30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...base} {...p}>
    <path d="M2 3h32M2 15h32M2 27h32" />
  </svg>
);

/* Social icons for the footer (brand blue via currentColor) */
export const InstagramIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const FacebookIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...base} {...p}>
    <path d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 12 2Z" />
  </svg>
);

export const YoutubeIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...base} {...p}>
    <rect x="2" y="5" width="20" height="14" rx="4" />
    <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
  </svg>
);

export const TwitchIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...base} {...p}>
    <path d="M4 2 2.5 6v14h5v2.5h3L13 20h4l4.5-4.5V2H4Zm15.5 12.5L17 17h-4.5L10 19.5V17H6V4h13.5v10.5ZM15 7.5h2v6h-2v-6Zm-5 0h2v6h-2v-6Z" />
  </svg>
);
