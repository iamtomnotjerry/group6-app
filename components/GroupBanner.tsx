/** Inline SVG so the banner always renders in dev (same artwork as `public/static/group6-banner.svg` for D2 / S3). */
export function GroupBanner() {
  return (
    <div className="banner-wrap" aria-hidden>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 320 72"
        width={320}
        height={72}
        className="banner-svg"
        role="img"
        aria-label="Group 6 · CMP6210"
      >
        <defs>
          <linearGradient id="bannerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="50%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect width="320" height="72" rx="12" fill="url(#bannerGrad)" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
        <text
          x="24"
          y="38"
          fill="#f1f5f9"
          fontFamily="system-ui, Segoe UI, sans-serif"
          fontSize="18"
          fontWeight="600"
          filter="url(#softGlow)"
        >
          Group 6
        </text>
        <text x="108" y="38" fill="#a5b4fc" fontFamily="system-ui, sans-serif" fontSize="18" fontWeight="600">
          Todo
        </text>
        <text x="24" y="58" fill="#94a3b8" fontFamily="system-ui, sans-serif" fontSize="11">
          CMP6210 · static asset also in /public/static/
        </text>
      </svg>
    </div>
  );
}
