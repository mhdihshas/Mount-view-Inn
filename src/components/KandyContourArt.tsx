export function KandyContourArt({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 600"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-60 440C80 390 150 280 290 295C430 310 510 190 660 175C760 165 810 210 860 185"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M-60 480C95 430 175 315 320 330C465 345 535 225 685 215C775 208 825 245 860 225"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M-60 520C115 470 200 355 345 368C490 380 565 268 710 258C790 252 835 280 860 265"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M-60 395C65 345 130 235 260 250C390 265 480 140 630 130C735 122 800 160 860 140"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <path
        d="M-40 345C55 300 120 190 235 205C350 220 445 95 595 88C710 82 785 115 855 95"
        stroke="currentColor"
        strokeWidth="0.7"
      />
    </svg>
  );
}
