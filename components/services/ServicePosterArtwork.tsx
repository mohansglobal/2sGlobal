interface ServicePosterArtworkProps {
  serviceId: string;
}

/**
 * Full-bleed emerald, obsidian, and brushed-gold editorial poster graphics
 * used for service cards without a raster asset, avoiding monitor/UI mockups.
 */
export function ServicePosterArtwork({ serviceId }: ServicePosterArtworkProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="45 0 230 180"
      className="h-full w-full block transition-transform duration-500 ease-out group-hover:scale-105"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`bg-${serviceId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#071914" />
          <stop offset="52%" stopColor="#004431" />
          <stop offset="100%" stopColor="#092019" />
        </linearGradient>
        <radialGradient id={`glow-${serviceId}`} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#071914" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`gold-${serviceId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5DC8B" />
          <stop offset="55%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9D7A22" />
        </linearGradient>
        <linearGradient id={`jade-${serviceId}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2A9D78" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#003828" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      <rect width="320" height="180" fill={`url(#bg-${serviceId})`} />
      <rect width="320" height="180" fill={`url(#glow-${serviceId})`} />

      {serviceId === "custom-software-development" ? (
        <g>
          <polygon
            points="160,26 218,58 160,90 102,58"
            fill={`url(#jade-${serviceId})`}
            stroke={`url(#gold-${serviceId})`}
            strokeWidth="1.4"
          />
          <polygon
            points="102,58 160,90 160,148 102,116"
            fill="#003B2A"
            stroke={`url(#gold-${serviceId})`}
            strokeWidth="1.2"
          />
          <polygon
            points="218,58 218,116 160,148 160,90"
            fill="#07281F"
            stroke={`url(#gold-${serviceId})`}
            strokeWidth="1.2"
          />
          <polygon
            points="160,46 190,63 160,80 130,63"
            fill="none"
            stroke="#F5DC8B"
            strokeWidth="1.3"
          />
          <circle cx="80" cy="48" r="3" fill="#F5DC8B" />
          <circle cx="240" cy="132" r="3" fill="#F5DC8B" />
          <path
            d="M 80 48 Q 112 36 130 58 M 190 122 Q 214 134 240 132"
            fill="none"
            stroke={`url(#gold-${serviceId})`}
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
        </g>
      ) : null}

      {serviceId === "mobile-apps-development" ? (
        <g>
          <ellipse
            cx="160"
            cy="92"
            rx="94"
            ry="32"
            transform="rotate(-14 160 92)"
            fill="none"
            stroke={`url(#gold-${serviceId})`}
            strokeWidth="1.3"
            opacity="0.8"
          />
          <rect
            x="104"
            y="42"
            width="58"
            height="86"
            rx="14"
            transform="rotate(-10 133 85)"
            fill="#0A2B22"
            stroke={`url(#gold-${serviceId})`}
            strokeWidth="1.4"
          />
          <rect
            x="148"
            y="36"
            width="64"
            height="94"
            rx="16"
            transform="rotate(8 180 83)"
            fill={`url(#jade-${serviceId})`}
            stroke="#F5DC8B"
            strokeWidth="1.5"
          />
          <circle cx="180" cy="83" r="14" fill="none" stroke="#F5DC8B" strokeWidth="1.5" />
          <circle cx="180" cy="83" r="5" fill="#F5DC8B" />
        </g>
      ) : null}

      {serviceId === "erp-application" ? (
        <g>
          <circle cx="160" cy="90" r="58" fill="none" stroke="#2A9D78" strokeWidth="1" opacity="0.45" />
          <line x1="160" y1="90" x2="96" y2="54" stroke={`url(#gold-${serviceId})`} strokeWidth="1.5" />
          <line x1="160" y1="90" x2="224" y2="54" stroke={`url(#gold-${serviceId})`} strokeWidth="1.5" />
          <line x1="160" y1="90" x2="96" y2="128" stroke={`url(#gold-${serviceId})`} strokeWidth="1.5" />
          <line x1="160" y1="90" x2="224" y2="128" stroke={`url(#gold-${serviceId})`} strokeWidth="1.5" />
          {[
            [96, 54],
            [224, 54],
            [96, 128],
            [224, 128],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle
                cx={cx}
                cy={cy}
                r="14"
                fill="#07281F"
                stroke={`url(#gold-${serviceId})`}
                strokeWidth="1.5"
              />
              <circle cx={cx} cy={cy} r="4.5" fill="#F5DC8B" />
            </g>
          ))}
          <polygon
            points="160,64 184,90 160,116 136,90"
            fill={`url(#jade-${serviceId})`}
            stroke="#F5DC8B"
            strokeWidth="1.6"
          />
        </g>
      ) : null}

      {serviceId === "ai-machine-learning" ? (
        <g>
          <circle
            cx="160"
            cy="90"
            r="52"
            fill="none"
            stroke={`url(#gold-${serviceId})`}
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <circle cx="160" cy="90" r="36" fill={`url(#jade-${serviceId})`} stroke="#F5DC8B" strokeWidth="1.4" />
          <path
            d="M 142 82 C 142 70 158 68 160 80 C 162 68 178 70 178 82 C 184 86 182 100 172 104 C 166 108 154 108 148 104 C 138 100 136 86 142 82 Z"
            fill="none"
            stroke="#F5DC8B"
            strokeWidth="1.7"
          />
          <line x1="160" y1="74" x2="160" y2="106" stroke="#F5DC8B" strokeWidth="1.3" />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 160 + Math.cos(rad) * 52;
            const y = 90 + Math.sin(rad) * 52;
            return <circle key={deg} cx={x} cy={y} r="3.5" fill="#F5DC8B" />;
          })}
        </g>
      ) : null}

      {serviceId === "digital-marketing-seo" ? (
        <g>
          <circle cx="144" cy="96" r="50" fill="none" stroke="#2A9D78" strokeWidth="1.4" opacity="0.6" />
          <circle cx="144" cy="96" r="34" fill="none" stroke={`url(#gold-${serviceId})`} strokeWidth="1.4" opacity="0.8" />
          <circle cx="144" cy="96" r="16" fill={`url(#jade-${serviceId})`} stroke="#F5DC8B" strokeWidth="1.4" />
          <path
            d="M 96 132 L 146 94 L 176 102 L 228 48"
            fill="none"
            stroke={`url(#gold-${serviceId})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="234,42 214,47 228,62" fill="#F5DC8B" />
        </g>
      ) : null}

      {serviceId === "dedicated-engineering-teams" ? (
        <g>
          <ellipse
            cx="160"
            cy="128"
            rx="94"
            ry="20"
            fill="none"
            stroke={`url(#gold-${serviceId})`}
            strokeWidth="1.4"
            opacity="0.75"
          />
          {[
            { x: 108, h: 52, y: 74 },
            { x: 160, h: 72, y: 54 },
            { x: 212, h: 52, y: 74 },
          ].map(({ x, h, y }) => (
            <g key={x}>
              <rect
                x={x - 16}
                y={y}
                width="32"
                height={h}
                rx="8"
                fill={`url(#jade-${serviceId})`}
                stroke={`url(#gold-${serviceId})`}
                strokeWidth="1.4"
              />
              <circle
                cx={x}
                cy={y - 14}
                r="10"
                fill="#07281F"
                stroke="#F5DC8B"
                strokeWidth="1.5"
              />
            </g>
          ))}
        </g>
      ) : null}

      {serviceId === "tailor-made-solutions" ? (
        <g>
          <circle cx="160" cy="90" r="60" fill="none" stroke="#2A9D78" strokeWidth="1" opacity="0.45" />
          <polygon
            points="160,28 214,90 160,152 106,90"
            fill={`url(#jade-${serviceId})`}
            stroke={`url(#gold-${serviceId})`}
            strokeWidth="1.7"
          />
          <polygon
            points="160,46 196,90 160,134 124,90"
            fill="none"
            stroke="#F5DC8B"
            strokeWidth="1.3"
          />
          <line x1="160" y1="28" x2="160" y2="152" stroke="#F5DC8B" strokeWidth="1" opacity="0.7" />
          <line x1="106" y1="90" x2="214" y2="90" stroke="#F5DC8B" strokeWidth="1" opacity="0.7" />
          <circle cx="160" cy="90" r="6" fill="#F5DC8B" />
        </g>
      ) : null}

      {serviceId === "cloud-devops-qa" ? (
        <g>
          <ellipse
            cx="160"
            cy="92"
            rx="84"
            ry="32"
            transform="rotate(-12 160 92)"
            fill="none"
            stroke={`url(#gold-${serviceId})`}
            strokeWidth="1.3"
            strokeDasharray="5 3"
          />
          <path
            d="M 160 34 L 204 52 V 92 C 204 120 184 140 160 150 C 136 140 116 120 116 92 V 52 Z"
            fill={`url(#jade-${serviceId})`}
            stroke={`url(#gold-${serviceId})`}
            strokeWidth="1.6"
          />
          <path
            d="M 143 92 L 155 104 L 179 78"
            fill="none"
            stroke="#F5DC8B"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ) : null}
    </svg>
  );
}
