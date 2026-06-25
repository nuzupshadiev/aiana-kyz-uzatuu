export function FloralCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="28" cy="28" r="14" fill="#f0ddd8" opacity="0.7" />
      <circle cx="42" cy="18" r="10" fill="#d4a5a5" opacity="0.5" />
      <circle cx="18" cy="42" r="8" fill="#d4a5a5" opacity="0.4" />
      <ellipse cx="55" cy="35" rx="6" ry="10" fill="#a8b5a4" opacity="0.6" />
      <ellipse cx="35" cy="55" rx="10" ry="5" fill="#7d8f7a" opacity="0.4" />
      <path
        d="M60 10 Q80 30 70 55 Q50 45 60 10"
        fill="#a8b5a4"
        opacity="0.35"
      />
      <path
        d="M10 60 Q30 80 55 70 Q45 50 10 60"
        fill="#7d8f7a"
        opacity="0.3"
      />
    </svg>
  );
}

export function GoldArc({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M10 35 Q100 0 190 35"
        stroke="#d4b896"
        strokeWidth="0.75"
        fill="none"
      />
      <path
        d="M30 35 Q100 8 170 35"
        stroke="#b8956a"
        strokeWidth="0.5"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}
