import { ProjectArtId } from '../data/portfolio';

interface ProjectArtworkProps {
  id: ProjectArtId;
  className?: string;
}

/**
 * Original abstract semiconductor & engineering poster artwork for each project.
 * Zero stock images, zero external network dependencies, crisp vector clarity at any resolution.
 */
export default function ProjectArtwork({ id, className = '' }: ProjectArtworkProps) {
  switch (id) {
    case 'snn':
      // Neuromorphic spike trains + PolarFire FPGA die matrix
      return (
        <svg viewBox="0 0 400 280" className={`h-full w-full ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="snnBg" cx="65%" cy="35%" r="75%">
              <stop offset="0%" stopColor="#0f2942" />
              <stop offset="60%" stopColor="#0b101d" />
              <stop offset="100%" stopColor="#08090d" />
            </radialGradient>
          </defs>
          <rect width="400" height="280" fill="url(#snnBg)" />
          {/* FPGA LUT grid */}
          {Array.from({ length: 8 }).map((_, r) =>
            Array.from({ length: 12 }).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={28 + c * 29}
                y={24 + r * 28}
                width="18"
                height="16"
                rx="2"
                fill={(r + c) % 5 === 0 ? '#38BDF8' : '#1E293B'}
                fillOpacity={(r + c) % 5 === 0 ? 0.22 : 0.26}
              />
            ))
          )}
          {/* Spiking neuron graph */}
          <g stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.2">
            <line x1="76" y1="80" x2="180" y2="62" />
            <line x1="76" y1="80" x2="180" y2="128" />
            <line x1="76" y1="150" x2="180" y2="128" />
            <line x1="76" y1="150" x2="180" y2="196" />
            <line x1="180" y1="62" x2="292" y2="112" />
            <line x1="180" y1="128" x2="292" y2="112" />
            <line x1="180" y1="128" x2="292" y2="176" />
            <line x1="180" y1="196" x2="292" y2="176" />
          </g>
          {[
            [76, 80, '#38BDF8'],
            [76, 150, '#6366F1'],
            [180, 62, '#38BDF8'],
            [180, 128, '#E50914'],
            [180, 196, '#38BDF8'],
            [292, 112, '#7DD3FC'],
            [292, 176, '#6366F1'],
          ].map(([cx, cy, color], idx) => (
            <g key={idx}>
              <circle cx={cx as number} cy={cy as number} r="13" fill={color as string} fillOpacity="0.16" />
              <circle cx={cx as number} cy={cy as number} r="5.5" fill={color as string} />
            </g>
          ))}
          {/* Spike raster bar */}
          <g stroke="#7DD3FC" strokeWidth="2.2" strokeLinecap="round">
            {[40, 56, 88, 124, 134, 172, 206, 218, 250, 290, 304, 336, 352].map((x, i) => (
              <line key={x} x1={x} y1={242} x2={x} y2={i % 3 === 0 ? 214 : 226} strokeOpacity={0.75} />
            ))}
          </g>
          <path d="M24 242 H376" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1" />
        </svg>
      );

    case 'cdc':
      // Switched-capacitor plates + ring oscillator phase field
      return (
        <svg viewBox="0 0 400 280" className={`h-full w-full ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="cdcBg" cx="50%" cy="42%" r="72%">
              <stop offset="0%" stopColor="#0e2c44" />
              <stop offset="65%" stopColor="#0a111e" />
              <stop offset="100%" stopColor="#08090d" />
            </radialGradient>
          </defs>
          <rect width="400" height="280" fill="url(#cdcBg)" />
          {/* Concentric E-field rings */}
          {[42, 72, 104, 138, 174].map((r, i) => (
            <circle
              key={r}
              cx="200"
              cy="126"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? '#38BDF8' : '#6366F1'}
              strokeOpacity={0.42 - i * 0.06}
              strokeWidth="1.2"
              strokeDasharray={i === 2 ? '8 6' : undefined}
            />
          ))}
          {/* Parallel-plate sensing capacitor symbol */}
          <g stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round">
            <line x1="88" y1="126" x2="176" y2="126" strokeOpacity="0.65" />
            <line x1="224" y1="126" x2="312" y2="126" strokeOpacity="0.65" />
            <line x1="176" y1="74" x2="176" y2="178" stroke="#38BDF8" strokeWidth="5" />
            <line x1="224" y1="74" x2="224" y2="178" stroke="#38BDF8" strokeWidth="5" />
          </g>
          {/* Charge dots inside plates */}
          {[94, 114, 134, 154].map((y) => (
            <circle key={y} cx="200" cy={y} r="3" fill="#7DD3FC" fillOpacity="0.85" />
          ))}
          {/* Time-encoded output pulse */}
          <path
            d="M28 232 H76 V206 H112 V232 H144 V206 H172 V232 H200 V206 H224 V232 H256 V206 H288 V232 H324 V206 H372"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeOpacity="0.85"
          />
          <text x="28" y="34" fill="#7DD3FC" fillOpacity="0.65" fontSize="11" fontFamily="JetBrains Mono, monospace">
            180 nm · SC-CDC
          </text>
        </svg>
      );

    case 'pll':
      // Phase-locked sinusoidal spectrum & harmonic loop
      return (
        <svg viewBox="0 0 400 280" className={`h-full w-full ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="pllBg" cx="50%" cy="45%" r="72%">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="65%" stopColor="#0c1020" />
              <stop offset="100%" stopColor="#08090d" />
            </radialGradient>
          </defs>
          <rect width="400" height="280" fill="url(#pllBg)" />
          {/* Horizontal scope grid */}
          {[60, 100, 140, 180, 220].map((y) => (
            <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#6366F1" strokeOpacity="0.16" />
          ))}
          {/* Low-freq reference wave */}
          <path
            d="M0 140 Q50 55 100 140 T200 140 T300 140 T400 140"
            fill="none"
            stroke="#6366F1"
            strokeWidth="2.5"
            strokeOpacity="0.7"
          />
          {/* High-freq locked VCO wave */}
          <path
            d="M0 140 C15 70, 25 210, 40 140 C55 70, 65 210, 80 140 C95 70, 105 210, 120 140 C135 70, 145 210, 160 140 C175 70, 185 210, 200 140 C215 70, 225 210, 240 140 C255 70, 265 210, 280 140 C295 70, 305 210, 320 140 C335 70, 345 210, 360 140 C375 70, 385 210, 400 140"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.4"
          />
          {/* Lock ring reticle */}
          <circle cx="200" cy="140" r="64" fill="none" stroke="#A5B4FC" strokeOpacity="0.3" strokeDasharray="4 6" />
          <circle cx="200" cy="140" r="28" fill="#38BDF8" fillOpacity="0.12" stroke="#38BDF8" strokeOpacity="0.7" />
          <circle cx="200" cy="140" r="4" fill="#fff" />
          <text x="24" y="34" fill="#A5B4FC" fillOpacity="0.75" fontSize="11" fontFamily="JetBrains Mono, monospace">
            PLL · PFD → CP → VCO → ÷N
          </text>
        </svg>
      );

    case 'sram':
      // Architectural 22 nm FinFET 3D fins & 6T gate layout
      return (
        <svg viewBox="0 0 400 280" className={`h-full w-full ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="sramBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1b0b12" />
              <stop offset="55%" stopColor="#101322" />
              <stop offset="100%" stopColor="#08090d" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#sramBg)" />
          {/* FinFET fins */}
          {[56, 92, 128, 164, 200].map((y, i) => (
            <rect
              key={y}
              x="28"
              y={y}
              width="344"
              height="10"
              rx="2"
              fill={i % 2 === 0 ? '#6366F1' : '#38BDF8'}
              fillOpacity={0.28}
              stroke={i % 2 === 0 ? '#818CF8' : '#7DD3FC'}
              strokeOpacity="0.55"
            />
          ))}
          {/* Poly gate vertical bars */}
          {[78, 148, 218, 288].map((x, i) => (
            <rect
              key={x}
              x={x}
              y="26"
              width="20"
              height="208"
              rx="2"
              fill={i === 1 || i === 2 ? '#E50914' : '#38BDF8'}
              fillOpacity={i === 1 || i === 2 ? 0.32 : 0.16}
              stroke={i === 1 || i === 2 ? '#F87171' : '#38BDF8'}
              strokeOpacity="0.6"
            />
          ))}
          {/* Bitcell boundary frame */}
          <rect x="64" y="42" width="258" height="176" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeDasharray="6 4" />
          <text x="24" y="256" fill="#FCA5A5" fillOpacity="0.8" fontSize="11" fontFamily="JetBrains Mono, monospace">
            22 nm FinFET · 6T BITCELL LAYOUT
          </text>
        </svg>
      );

    case 'riva':
      // Digital SystemVerilog waveform lanes + AST diagnostic node
      return (
        <svg viewBox="0 0 400 280" className={`h-full w-full ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="rivaBg" cx="72%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#1e1326" />
              <stop offset="55%" stopColor="#0d1424" />
              <stop offset="100%" stopColor="#08090d" />
            </radialGradient>
          </defs>
          <rect width="400" height="280" fill="url(#rivaBg)" />
          {/* Digital timing waveforms */}
          <g fill="none" strokeWidth="2.2">
            {/* clk */}
            <path d="M24 68 H56 V44 H88 V68 H120 V44 H152 V68 H184 V44 H216 V68 H248 V44 H280 V68 H312 V44 H344 V68 H376" stroke="#38BDF8" strokeOpacity="0.78" />
            {/* valid */}
            <path d="M24 114 H104 V90 H232 V114 H304 V90 H376" stroke="#6366F1" strokeOpacity="0.9" />
            {/* bus */}
            <path d="M24 150 H80 L92 138 H188 L200 150 L188 162 H92 L80 150 M200 150 H292 L304 138 H376 M292 150 L304 162 H376" stroke="#7DD3FC" strokeOpacity="0.65" />
            {/* assert flag */}
            <path d="M24 198 H186 V176 H244 V198 H376" stroke="#E50914" strokeOpacity="0.9" />
          </g>
          {/* Diagnostic reticle on transition */}
          <circle cx="215" cy="187" r="34" fill="none" stroke="#E50914" strokeOpacity="0.45" strokeDasharray="5 5" />
          <line x1="215" y1="30" x2="215" y2="230" stroke="#E50914" strokeOpacity="0.35" strokeDasharray="4 4" />
          <text x="24" y="252" fill="#BAE6FD" fillOpacity="0.75" fontSize="11" fontFamily="JetBrains Mono, monospace">
            IEEE 1800 SV · AST · VCD DEBUG
          </text>
        </svg>
      );

    case 'gesture':
      // Acoustic speech waveform bars + FSM state transitions
      return (
        <svg viewBox="0 0 400 280" className={`h-full w-full ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="gesBg" cx="38%" cy="45%" r="72%">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="60%" stopColor="#0f1120" />
              <stop offset="100%" stopColor="#08090d" />
            </radialGradient>
          </defs>
          <rect width="400" height="280" fill="url(#gesBg)" />
          {/* FSM state ring */}
          <g fill="none" stroke="#818CF8" strokeWidth="1.5" strokeOpacity="0.45">
            <circle cx="200" cy="110" r="68" strokeDasharray="8 6" />
            {[
              [200, 42],
              [268, 110],
              [200, 178],
              [132, 110],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="14" fill="#171B25" stroke="#38BDF8" strokeOpacity="0.8" />
                <circle cx={cx} cy={cy} r="4" fill="#38BDF8" />
              </g>
            ))}
          </g>
          {/* Speech equalizer waveform */}
          {[
            22, 46, 30, 68, 92, 54, 110, 74, 48, 86, 62, 102, 58, 38, 72, 44, 28,
          ].map((amp, i) => {
            const x = 44 + i * 19;
            return (
              <rect
                key={i}
                x={x}
                y={224 - amp * 0.42}
                width="8"
                height={amp * 0.84}
                rx="4"
                fill={i % 3 === 0 ? '#38BDF8' : '#818CF8'}
                fillOpacity={0.72}
              />
            );
          })}
          <text x="24" y="264" fill="#C4B5FD" fillOpacity="0.75" fontSize="11" fontFamily="JetBrains Mono, monospace">
            FPGA · VERILOG FSM · OFFLINE
          </text>
        </svg>
      );
  }
}
