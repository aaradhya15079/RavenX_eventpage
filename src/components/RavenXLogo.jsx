export default function RavenXLogo() {
  return (
    <div className="rx-hero-logo-box">
      <svg
        className="rx-hero-svg"
        viewBox="0 0 1000 280"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="RAVENX"
      >
        <defs>
          <linearGradient id="rxSilverGrad" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="22%" stopColor="#f3e8ff" />
            <stop offset="45%" stopColor="#c99bff" />
            <stop offset="56%" stopColor="#ffffff" />
            <stop offset="78%" stopColor="#a86ce8" />
            <stop offset="100%" stopColor="#f8f2ff" />
          </linearGradient>

          <linearGradient id="rxPurpleGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fae8ff" />
            <stop offset="25%" stopColor="#d875ff" />
            <stop offset="52%" stopColor="#a800ff" />
            <stop offset="78%" stopColor="#6b00c9" />
            <stop offset="100%" stopColor="#e8b8ff" />
          </linearGradient>

          <filter id="rxPurpleGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="rxLineShine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#d8b4fe" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
        </defs>

        <path
          d="M90 190 Q220 230 310 190"
          fill="none"
          stroke="url(#rxLineShine)"
          strokeWidth="2"
          opacity="0.65"
        />

        <text
          x="420"
          y="180"
          textAnchor="middle"
          className="rx-svg-main"
          fill="url(#rxSilverGrad)"
        >
          RAVEN
        </text>

        <text
          x="795"
          y="194"
          textAnchor="middle"
          className="rx-svg-x"
          fill="url(#rxPurpleGrad)"
          filter="url(#rxPurpleGlow)"
        >
          X
        </text>

        <path
          d="M65 206 Q24 244 148 228"
          fill="none"
          stroke="#d8a6ff"
          strokeWidth="2.6"
          opacity="0.78"
        />

        <path
          d="M825 214 Q918 248 962 170"
          fill="none"
          stroke="#c084fc"
          strokeWidth="2.6"
          opacity="0.78"
        />

        <g className="rx-svg-sparkles" filter="url(#rxPurpleGlow)">
          <path
            d="M170 90 L177 108 L195 115 L177 122 L170 140 L163 122 L145 115 L163 108 Z"
            fill="#f5e1ff"
          />
          <path
            d="M715 48 L720 62 L734 67 L720 72 L715 86 L710 72 L696 67 L710 62 Z"
            fill="#ffffff"
          />
          <path
            d="M915 102 L920 116 L934 121 L920 126 L915 140 L910 126 L896 121 L910 116 Z"
            fill="#e9b8ff"
          />
          <path
            d="M390 45 L394 55 L404 59 L394 63 L390 73 L386 63 L376 59 L386 55 Z"
            fill="#ffffff"
          />
        </g>
      </svg>
    </div>
  );
}
