import { useId } from "react";

/** Same artwork as app/icon.svg (the favicon). */
export function Logo({ className = "size-6" }: { className?: string }) {
  const bg = useId(); // unique gradient id per instance
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden>
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#191919" />
          <stop offset="1" stopColor="#080808" />
        </linearGradient>
      </defs>
      <rect width="128" height="128" rx="28" fill={`url(#${bg})`} />
      <rect x="0.5" y="0.5" width="127" height="127" rx="27.5" fill="none" stroke="#fff" strokeOpacity="0.12" />
      <g transform="translate(13.6 13.6) scale(4.2)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
        <path d="M12 4v16" />
        <path d="M8 7.5v9M16 7.5v9" strokeOpacity=".7" />
        <path d="M4 10.5v3M20 10.5v3" strokeOpacity=".45" />
      </g>
    </svg>
  );
}
