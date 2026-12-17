import { FloorPlanLevel } from '../data/properties';

interface ArchitecturalFloorPlanProps {
  propertyName: string;
  referenceId: string;
  level: FloorPlanLevel;
  builtUpArea: string;
}

export function ArchitecturalFloorPlan({
  propertyName,
  referenceId,
  level,
  builtUpArea,
}: ArchitecturalFloorPlanProps) {
  const isGround = level.id === 'ground';
  const zones = level.zones;

  return (
    <div className="relative w-full aspect-[4/3] rounded-sm bg-[#FAF7F0] border border-light-outline-variant overflow-hidden select-none">
      <svg
        viewBox="0 0 800 600"
        className="w-full h-full"
        role="img"
        aria-label={`${propertyName} — ${level.label} architectural floor plan`}
      >
        <defs>
          <pattern id="arch-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5E0D5" strokeWidth="0.75" />
          </pattern>
          <pattern id="water-lines" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M 0 6 L 12 6" fill="none" stroke="#8FB8A4" strokeWidth="0.75" opacity="0.55" />
          </pattern>
        </defs>

        {/* Background Architectural Paper & Grid */}
        <rect width="800" height="600" fill="#FAF7F0" />
        <rect width="800" height="600" fill="url(#arch-grid)" />

        {/* Outer Sheet Frame */}
        <rect x="20" y="20" width="760" height="560" fill="none" stroke="#C1C8C2" strokeWidth="1" />

        {/* Title Block Header */}
        <text
          x="44"
          y="54"
          fill="#755A25"
          fontSize="11"
          fontFamily="Poppins, sans-serif"
          letterSpacing="2"
        >
          AURELIA ESTATES · ARCHITECTURAL DOSSIER
        </text>
        <text
          x="44"
          y="80"
          fill="#1C1C19"
          fontSize="22"
          fontFamily="Playfair, Georgia, serif"
          fontWeight="600"
        >
          {propertyName} — {level.label}
        </text>
        <text
          x="756"
          y="54"
          textAnchor="end"
          fill="#424843"
          fontSize="11"
          fontFamily="Spline Sans Mono, monospace"
        >
          REF {referenceId} · {builtUpArea}
        </text>

        {/* Compass Rose */}
        <g transform="translate(728, 108)">
          <circle cx="0" cy="0" r="18" fill="none" stroke="#C5A467" strokeWidth="1" />
          <polygon points="0,-13 4,2 0,-1 -4,2" fill="#032517" />
          <polygon points="0,13 4,2 0,-1 -4,2" fill="#C5A467" opacity="0.5" />
          <text
            x="0"
            y="-22"
            textAnchor="middle"
            fill="#032517"
            fontSize="10"
            fontFamily="Spline Sans Mono, monospace"
          >
            N
          </text>
        </g>

        {isGround ? (
          /* Ground Level Architectural Layout */
          <g>
            {/* Central Water Court / Pool */}
            <rect
              x="310"
              y="148"
              width="190"
              height="122"
              fill="#E6F2EC"
              stroke="#032517"
              strokeWidth="1.5"
            />
            <rect x="310" y="148" width="190" height="122" fill="url(#water-lines)" />
            <text
              x="405"
              y="205"
              textAnchor="middle"
              fill="#1B3B2B"
              fontSize="11"
              fontFamily="Poppins, sans-serif"
              letterSpacing="1.5"
            >
              CENTRAL WATER COURT
            </text>
            <text
              x="405"
              y="223"
              textAnchor="middle"
              fill="#424843"
              fontSize="10"
              fontFamily="Spline Sans Mono, monospace"
            >
              45&apos; × 14&apos; BASALT LAP POOL
            </text>

            {/* Zone 1: Living & Dining Pavilion */}
            <rect
              x="72"
              y="130"
              width="238"
              height="330"
              fill="#FFFFFF"
              fillOpacity="0.88"
              stroke="#032517"
              strokeWidth="3"
            />
            {/* Sliding glass opening to water court */}
            <line x1="310" y1="168" x2="310" y2="255" stroke="#C5A467" strokeWidth="4" />
            <text
              x="191"
              y="268"
              textAnchor="middle"
              fill="#032517"
              fontSize="14"
              fontFamily="Playfair, Georgia, serif"
              fontWeight="600"
            >
              {zones[0]?.title ?? 'Living & Dining Pavilion'}
            </text>
            <text
              x="191"
              y="290"
              textAnchor="middle"
              fill="#755A25"
              fontSize="11"
              fontFamily="Spline Sans Mono, monospace"
            >
              {zones[0]?.detail ?? "38' × 24'"}
            </text>
            {/* Furniture outline */}
            <rect x="108" y="164" width="160" height="58" fill="none" stroke="#C1C8C2" strokeWidth="1" rx="2" />
            <rect x="132" y="346" width="118" height="44" fill="none" stroke="#C1C8C2" strokeWidth="1" rx="2" />

            {/* Zone 2: Culinary & Service Wing */}
            <rect
              x="310"
              y="270"
              width="210"
              height="190"
              fill="#FFFFFF"
              fillOpacity="0.88"
              stroke="#032517"
              strokeWidth="3"
            />
            {/* Kitchen island outline */}
            <rect x="355" y="310" width="110" height="32" fill="#F0EDE9" stroke="#755A25" strokeWidth="1.2" />
            <text
              x="415"
              y="386"
              textAnchor="middle"
              fill="#032517"
              fontSize="13"
              fontFamily="Playfair, Georgia, serif"
              fontWeight="600"
            >
              {zones[1]?.title ?? 'Culinary & Service Wing'}
            </text>
            <text
              x="415"
              y="406"
              textAnchor="middle"
              fill="#755A25"
              fontSize="10.5"
              fontFamily="Spline Sans Mono, monospace"
            >
              {zones[1]?.detail ?? "22' × 16'"}
            </text>

            {/* Zone 3: Guest Suite */}
            <rect
              x="520"
              y="148"
              width="206"
              height="312"
              fill="#FFFFFF"
              fillOpacity="0.88"
              stroke="#032517"
              strokeWidth="3"
            />
            {/* En-suite partition */}
            <line x1="520" y1="358" x2="726" y2="358" stroke="#032517" strokeWidth="1.5" />
            <text
              x="623"
              y="246"
              textAnchor="middle"
              fill="#032517"
              fontSize="13.5"
              fontFamily="Playfair, Georgia, serif"
              fontWeight="600"
            >
              {zones[2]?.title ?? 'Garden Guest Suite'}
            </text>
            <text
              x="623"
              y="268"
              textAnchor="middle"
              fill="#755A25"
              fontSize="10.5"
              fontFamily="Spline Sans Mono, monospace"
            >
              {zones[2]?.detail ?? "18' × 16'"}
            </text>
            <text
              x="623"
              y="414"
              textAnchor="middle"
              fill="#424843"
              fontSize="10"
              fontFamily="Poppins, sans-serif"
              letterSpacing="1"
            >
              DRESSING &amp; BATH SUITE
            </text>

            {/* Shaded Verandah Colonnade */}
            <rect
              x="72"
              y="460"
              width="654"
              height="50"
              fill="#F6F3EE"
              stroke="#C5A467"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <text
              x="400"
              y="490"
              textAnchor="middle"
              fill="#755A25"
              fontSize="11"
              fontFamily="Poppins, sans-serif"
              letterSpacing="2"
            >
              BURMA TEAK SHADED VERANDAH &amp; GARDEN TERRACE
            </text>
          </g>
        ) : (
          /* First / Upper Level Architectural Layout */
          <g>
            {/* Zone 1: Primary Suite Wing */}
            <rect
              x="72"
              y="134"
              width="290"
              height="346"
              fill="#FFFFFF"
              fillOpacity="0.9"
              stroke="#032517"
              strokeWidth="3"
            />
            <line x1="72" y1="364" x2="362" y2="364" stroke="#032517" strokeWidth="1.5" />
            <rect x="136" y="176" width="160" height="96" fill="none" stroke="#C1C8C2" strokeWidth="1" rx="2" />
            <text
              x="217"
              y="302"
              textAnchor="middle"
              fill="#032517"
              fontSize="14"
              fontFamily="Playfair, Georgia, serif"
              fontWeight="600"
            >
              {zones[0]?.title ?? 'Primary Suite Wing'}
            </text>
            <text
              x="217"
              y="324"
              textAnchor="middle"
              fill="#755A25"
              fontSize="10.5"
              fontFamily="Spline Sans Mono, monospace"
            >
              {zones[0]?.detail ?? "28' × 20'"}
            </text>
            <text
              x="217"
              y="424"
              textAnchor="middle"
              fill="#424843"
              fontSize="10"
              fontFamily="Poppins, sans-serif"
              letterSpacing="1"
            >
              DUAL DRESSING &amp; PRIVATE LOGGIA
            </text>

            {/* Zone 3: Upper Lounge / Atrium Void */}
            <rect
              x="362"
              y="134"
              width="174"
              height="346"
              fill="#F6F3EE"
              stroke="#032517"
              strokeWidth="2.5"
            />
            <rect
              x="384"
              y="162"
              width="130"
              height="112"
              fill="#FAF7F0"
              stroke="#C5A467"
              strokeWidth="1.2"
              strokeDasharray="5 4"
            />
            <text
              x="449"
              y="222"
              textAnchor="middle"
              fill="#755A25"
              fontSize="10"
              fontFamily="Spline Sans Mono, monospace"
            >
              ATRIUM VOID BELOW
            </text>
            <text
              x="449"
              y="362"
              textAnchor="middle"
              fill="#032517"
              fontSize="13"
              fontFamily="Playfair, Georgia, serif"
              fontWeight="600"
            >
              {zones[2]?.title ?? 'Upper Lounge & Library'}
            </text>
            <text
              x="449"
              y="384"
              textAnchor="middle"
              fill="#755A25"
              fontSize="10"
              fontFamily="Spline Sans Mono, monospace"
            >
              {zones[2]?.detail ?? "20' × 16'"}
            </text>

            {/* Zone 2: Family Suites */}
            <rect
              x="536"
              y="134"
              width="190"
              height="346"
              fill="#FFFFFF"
              fillOpacity="0.9"
              stroke="#032517"
              strokeWidth="3"
            />
            <line x1="536" y1="306" x2="726" y2="306" stroke="#032517" strokeWidth="1.5" />
            <text
              x="631"
              y="214"
              textAnchor="middle"
              fill="#032517"
              fontSize="13"
              fontFamily="Playfair, Georgia, serif"
              fontWeight="600"
            >
              {zones[1]?.title ?? 'Family Suites'}
            </text>
            <text
              x="631"
              y="236"
              textAnchor="middle"
              fill="#755A25"
              fontSize="10"
              fontFamily="Spline Sans Mono, monospace"
            >
              {zones[1]?.detail ?? "17' × 15' avg."}
            </text>
            <text
              x="631"
              y="394"
              textAnchor="middle"
              fill="#424843"
              fontSize="10.5"
              fontFamily="Poppins, sans-serif"
              letterSpacing="1"
            >
              GARDEN SUITE &amp; BALCONY
            </text>
          </g>
        )}

        {/* Footer Scale Bar */}
        <g transform="translate(44, 548)">
          <line x1="0" y1="0" x2="120" y2="0" stroke="#032517" strokeWidth="1.5" />
          <line x1="0" y1="-5" x2="0" y2="5" stroke="#032517" strokeWidth="1.5" />
          <line x1="60" y1="-4" x2="60" y2="4" stroke="#032517" strokeWidth="1" />
          <line x1="120" y1="-5" x2="120" y2="5" stroke="#032517" strokeWidth="1.5" />
          <text x="132" y="4" fill="#424843" fontSize="10" fontFamily="Spline Sans Mono, monospace">
            SCALE 1:100 · ILLUSTRATIVE ARCHITECTURAL PLAN
          </text>
        </g>
      </svg>
    </div>
  );
}
