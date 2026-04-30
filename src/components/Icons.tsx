import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const stroke16 = { ...stroke, strokeWidth: 1.6 } as const;
const stroke17 = { ...stroke, strokeWidth: 1.7 } as const;

export const Icon = {
  Search: (p: IconProps) => (
    <svg {...stroke} {...p}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  ),
  Plus: (p: IconProps) => (
    <svg {...stroke} {...p}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  ChevronDown: (p: IconProps) => (
    <svg {...stroke} {...p}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  ),
  ChevronRight: (p: IconProps) => (
    <svg {...stroke} {...p}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  ),
  ArrowLeft: (p: IconProps) => (
    <svg {...stroke} {...p}>
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  ),
  ArrowRight: (p: IconProps) => (
    <svg {...stroke} {...p}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  ),
  Sidebar: (p: IconProps) => (
    <svg {...stroke16} {...p}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M9 4v16" />
    </svg>
  ),
  Home: (p: IconProps) => (
    <svg {...stroke16} {...p}>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9" />
    </svg>
  ),
  Doc: (p: IconProps) => (
    <svg {...stroke16} {...p}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
    </svg>
  ),
  Image: (p: IconProps) => (
    <svg {...stroke16} {...p}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="m21 17-5-5-9 9" />
    </svg>
  ),
  OpenWriter: (p: IconProps) => (
    <svg {...stroke} strokeWidth={2} {...p}>
      <path d="M3 6c3-1 6-1 9 1 3-2 6-2 9-1v12c-3-1-6-1-9 1-3-2-6-2-9-1z" />
      <path d="M12 7v13" />
      <path d="M8 10h2M8 13h2M14 10h2M14 13h2" />
    </svg>
  ),
  Undo: (p: IconProps) => (
    <svg {...stroke17} {...p}>
      <path d="M3 7h11a6 6 0 0 1 0 12H8" />
      <path d="M7 3 3 7l4 4" />
    </svg>
  ),
  Redo: (p: IconProps) => (
    <svg {...stroke17} {...p}>
      <path d="M21 7H10a6 6 0 0 0 0 12h6" />
      <path d="m17 3 4 4-4 4" />
    </svg>
  ),
  History: (p: IconProps) => (
    <svg {...stroke17} {...p}>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5M12 7v5l3 2" />
    </svg>
  ),
  Info: (p: IconProps) => (
    <svg {...stroke17} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8h.01M11 12h1v5h1" />
    </svg>
  ),
  Dots: (p: IconProps) => (
    <svg {...stroke} {...p}>
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="19" r="1" />
    </svg>
  ),
  Apple: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M16.4 12.4c0-2.6 2.1-3.8 2.2-3.9-1.2-1.7-3-2-3.7-2-1.6-.2-3 .9-3.8.9s-2-.9-3.3-.9c-1.7 0-3.3 1-4.2 2.5C2 12 3.3 16.7 5.1 19.3c.9 1.3 2 2.7 3.4 2.7 1.4 0 1.9-.9 3.5-.9s2.1.9 3.5.9c1.4 0 2.4-1.3 3.3-2.6.7-1 1.3-2 1.7-3.2-.1-.1-3.1-1.2-3.1-3.8zM14 4.4c.7-.9 1.2-2.1 1.1-3.4-1 0-2.3.7-3.1 1.6-.7.8-1.3 2-1.1 3.2 1.2.1 2.4-.6 3.1-1.4z" />
    </svg>
  ),
  Windows: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M3 5.5 11 4v8H3zM12 4l9-1.4V12h-9zM3 13h8v7l-8-1.4zM12 13h9v8.4L12 20z" />
    </svg>
  ),
  Linux: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 2c-2 0-3.5 1.5-3.5 4 0 1 0 1.6.4 2.6.6 1.5-.2 2-1.4 4-1 1.7-2 3.4-2 5 0 1.4.5 2.4 1.6 3.2-.1.5-.1 1 0 1.5.3.9 1.2 1.5 2.4 1.5.7 0 1.4-.2 2-.6.7-.4 1.5-.4 2.2 0 .6.4 1.3.6 2 .6 1.2 0 2.1-.6 2.4-1.5.1-.5.1-1 0-1.5 1-.8 1.6-1.8 1.6-3.2 0-1.6-1-3.3-2-5-1.2-2-2-2.5-1.4-4 .4-1 .4-1.6.4-2.6 0-2.5-1.5-4-3.5-4zm-1 4c.3 0 .5.3.5.7s-.2.8-.5.8-.5-.4-.5-.8.2-.7.5-.7zm2 0c.3 0 .5.3.5.7s-.2.8-.5.8-.5-.4-.5-.8.2-.7.5-.7z" />
    </svg>
  ),
  Github: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.55 9.55 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  ),
  Send: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M3.4 20.4 21 12 3.4 3.6 3 10l13 2-13 2z" />
    </svg>
  ),
  Phone: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M6.6 10.8a14 14 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.2 1z" />
    </svg>
  ),
  Mic: (p: IconProps) => (
    <svg {...stroke} {...p}>
      <rect x="9" y="3" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 19v3M8 22h8" />
    </svg>
  ),
  Paperclip: (p: IconProps) => (
    <svg {...stroke} {...p}>
      <path d="m21 12-8.5 8.5a5 5 0 0 1-7-7L13 5a3.5 3.5 0 1 1 5 5l-8 8a2 2 0 0 1-3-3l7-7" />
    </svg>
  ),
  Smile: (p: IconProps) => (
    <svg {...stroke} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
    </svg>
  ),
};
