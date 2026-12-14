interface LumiereCrestProps {
  className?: string;
}

export function LumiereCrest({ className = 'h-8 w-8' }: LumiereCrestProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
      <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.25" />
      {/* Botanical droplet & light ray monogram */}
      <path
        d="M32 14C32 14 22 27.5 22 35.5C22 41.299 26.477 46 32 46C37.523 46 42 41.299 42 35.5C42 27.5 32 14 32 14Z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M32 22V46M26 35.5C28.5 33.5 35.5 33.5 38 35.5"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <circle cx="32" cy="10" r="1.25" fill="currentColor" />
    </svg>
  );
}

export function BotanicalBottleDiagram({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Lumière Hydrating Serum architectural vessel blueprint"
    >
      {/* Subtle architectural measurement lines */}
      <line x1="36" y1="36" x2="36" y2="304" stroke="#7D8B78" strokeWidth="0.75" strokeDasharray="3 3" />
      <line x1="30" y1="36" x2="42" y2="36" stroke="#7D8B78" strokeWidth="0.75" />
      <line x1="30" y1="304" x2="42" y2="304" stroke="#7D8B78" strokeWidth="0.75" />
      <text x="16" y="174" fill="#7D8B78" fontSize="9" transform="rotate(-90 16 174)" letterSpacing="2">
        112 MM · 30 ML
      </text>

      {/* Dropper bulb */}
      <path
        d="M128 56C128 42.745 133.373 36 140 36C146.627 36 152 42.745 152 56V78H128V56Z"
        fill="#FAF7F2"
        stroke="#231F1D"
        strokeWidth="1.2"
      />
      {/* Brushed champagne gold collar */}
      <rect
        x="116"
        y="78"
        width="48"
        height="34"
        rx="2"
        fill="#D8C3B3"
        stroke="#231F1D"
        strokeWidth="1.2"
      />
      <line x1="116" y1="88" x2="164" y2="88" stroke="#231F1D" strokeWidth="0.6" strokeOpacity="0.35" />
      <line x1="116" y1="102" x2="164" y2="102" stroke="#231F1D" strokeWidth="0.6" strokeOpacity="0.35" />

      {/* Bottle shoulder & frosted body */}
      <path
        d="M122 112H158L165 124C178 134 188 148 188 166V292C188 298.627 182.627 304 176 304H104C97.373 304 92 298.627 92 292V166C92 148 102 134 115 124L122 112Z"
        fill="#E8DDD0"
        fillOpacity="0.7"
        stroke="#231F1D"
        strokeWidth="1.2"
      />
      {/* Internal pipette */}
      <path
        d="M136 112V264C136 270 138 275 140 278C142 275 144 270 144 264V112"
        stroke="#231F1D"
        strokeWidth="0.8"
        strokeOpacity="0.4"
        fill="#FAF7F2"
        fillOpacity="0.35"
      />
      {/* Front editorial label */}
      <rect
        x="108"
        y="170"
        width="64"
        height="92"
        fill="#FAF7F2"
        stroke="#231F1D"
        strokeWidth="0.75"
        strokeOpacity="0.5"
      />
      <text x="140" y="198" textAnchor="middle" fill="#231F1D" fontSize="10" fontFamily="serif" letterSpacing="2.4">
        LUMIÈRE
      </text>
      <line x1="122" y1="206" x2="158" y2="206" stroke="#7D8B78" strokeWidth="0.75" />
      <text x="140" y="222" textAnchor="middle" fill="#231F1D" fontSize="6.5" letterSpacing="1.2">
        SERUM NO. 01
      </text>
      <text x="140" y="234" textAnchor="middle" fill="#7D8B78" fontSize="6" letterSpacing="1">
        HYDRATING ELIXIR
      </text>
      <text x="140" y="252" textAnchor="middle" fill="#231F1D" fillOpacity="0.6" fontSize="5.5" letterSpacing="1">
        30 ML / 1.0 FL. OZ.
      </text>

      {/* Callout pointers */}
      <line x1="164" y1="95" x2="220" y2="95" stroke="#231F1D" strokeWidth="0.75" strokeOpacity="0.5" />
      <circle cx="164" cy="95" r="2" fill="#7D8B78" />
      <text x="226" y="92" fill="#231F1D" fontSize="7.5" fontWeight="600">
        Champagne Collar
      </text>
      <text x="226" y="103" fill="#231F1D" fillOpacity="0.65" fontSize="6.5">
        Brushed Satin Aluminum
      </text>

      <line x1="188" y1="215" x2="220" y2="215" stroke="#231F1D" strokeWidth="0.75" strokeOpacity="0.5" />
      <circle cx="188" cy="215" r="2" fill="#7D8B78" />
      <text x="226" y="212" fill="#231F1D" fontSize="7.5" fontWeight="600">
        UV-Frosted Glass
      </text>
      <text x="226" y="223" fill="#231F1D" fillOpacity="0.65" fontSize="6.5">
        Recyclable Apothecary Vessel
      </text>
    </svg>
  );
}
