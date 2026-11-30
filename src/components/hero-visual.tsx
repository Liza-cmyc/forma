export function HeroVisual() {
  return (
    <svg
      className="hero-visual absolute inset-0 h-full w-full"
      viewBox="0 0 1440 1024"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="forma-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D8D4CC" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#D8D4CC" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#D8D4CC" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="forma-glow-red" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C8102E" stopOpacity="0.2" />
          <stop offset="60%" stopColor="#C8102E" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#C8102E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="1120" cy="180" r="460" fill="url(#forma-glow-red)" />
      <circle cx="1180" cy="180" r="420" fill="url(#forma-glow)" />

      <circle
        cx="700"
        cy="470"
        r="330"
        fill="none"
        stroke="#D8D4CC"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      <circle
        cx="700"
        cy="470"
        r="330"
        fill="none"
        stroke="#8FD8E6"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeDasharray="2 10"
      />
      <circle cx="700" cy="470" r="128" fill="#D8D4CC" fillOpacity="0.07" />
      <circle cx="700" cy="470" r="128" fill="none" stroke="#D8D4CC" strokeOpacity="0.35" strokeWidth="1" />

      <rect
        x="520"
        y="240"
        width="420"
        height="250"
        rx="46"
        fill="#D8D4CC"
        fillOpacity="0.07"
        transform="rotate(18 730 365)"
      />
      <rect
        x="880"
        y="300"
        width="260"
        height="180"
        rx="36"
        fill="#8FD8E6"
        fillOpacity="0.06"
        transform="rotate(-14 1010 390)"
      />

      <path
        d="M -20 820 C 220 700, 420 900, 660 780 S 1180 620, 1460 760"
        fill="none"
        stroke="#8FD8E6"
        strokeOpacity="0.22"
        strokeWidth="1"
      />

      <circle cx="250" cy="820" r="150" fill="#D8D4CC" fillOpacity="0.05" />
      <circle cx="250" cy="820" r="90" fill="none" stroke="#D8D4CC" strokeOpacity="0.16" strokeWidth="1" />

      <circle cx="1250" cy="640" r="46" fill="#C8102E" fillOpacity="0.55" />
      <circle cx="1250" cy="640" r="80" fill="none" stroke="#C8102E" strokeOpacity="0.35" strokeWidth="1" />

      <path
        d="M 300 180 C 420 90, 620 130, 720 60"
        fill="none"
        stroke="#D8D4CC"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
    </svg>
  );
}
