import { ProjectId } from '../data/portfolio';

interface ProjectArtworkProps {
  id: ProjectId;
  className?: string;
}

/**
 * Distinct domain-specific engineering poster artwork for all 6 documentary projects.
 */
export default function ProjectArtwork({ id, className = '' }: ProjectArtworkProps) {
  switch (id) {
    case 'aquasentry':
      // Aquaculture geospatial cluster radar + ESP32 water-quality telemetry waves
      return (
        <svg viewBox="0 0 400 280" className={`h-full w-full ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="aqBg" cx="55%" cy="42%" r="75%">
              <stop offset="0%" stopColor="#083344" />
              <stop offset="60%" stopColor="#091522" />
              <stop offset="100%" stopColor="#08090d" />
            </radialGradient>
          </defs>
          <rect width="400" height="280" fill="url(#aqBg)" />
          {/* Geospatial 5km advisory rings */}
          {[38, 72, 108, 146].map((r, i) => (
            <circle
              key={r}
              cx="215"
              cy="126"
              r={r}
              fill="none"
              stroke="#22D3EE"
              strokeOpacity={0.35 - i * 0.06}
              strokeDasharray={i === 1 ? '6 5' : undefined}
            />
          ))}
          {/* Pond cluster nodes */}
          {[
            [185, 110, '#E50914', 7],
            [225, 134, '#E50914', 6],
            [248, 104, '#F59E0B', 5],
            [140, 150, '#38BDF8', 4.5],
            [285, 156, '#38BDF8', 4.5],
            [168, 74, '#22D3EE', 4],
          ].map(([cx, cy, color, r], idx) => (
            <g key={idx}>
              <circle cx={cx as number} cy={cy as number} r={(r as number) * 2.3} fill={color as string} fillOpacity="0.16" />
              <circle cx={cx as number} cy={cy as number} r={r as number} fill={color as string} />
            </g>
          ))}
          <line x1="185" y1="110" x2="225" y2="134" stroke="#FCA5A5" strokeWidth="1.3" strokeOpacity="0.7" />
          <line x1="225" y1="134" x2="248" y2="104" stroke="#FCA5A5" strokeWidth="1.3" strokeOpacity="0.7" />
          {/* Water-quality wave bottom */}
          <path
            d="M0 228 Q45 210 90 228 T180 228 T270 228 T360 228 T420 228"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeOpacity="0.75"
          />
          <path
            d="M0 242 Q45 226 90 242 T180 242 T270 242 T360 242 T420 242"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="1.5"
            strokeOpacity="0.4"
          />
          <text x="24" y="264" fill="#67E8F9" fillOpacity="0.75" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            ESP32 (60s) · ST-DBSCAN · 5KM ADVISORY
          </text>
        </svg>
      );

    case 'rag':
      // Document chunks -> vector embedding constellation -> grounded LLM synthesis
      return (
        <svg viewBox="0 0 400 280" className={`h-full w-full ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="ragBg" cx="60%" cy="40%" r="75%">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="60%" stopColor="#0e1324" />
              <stop offset="100%" stopColor="#08090d" />
            </radialGradient>
          </defs>
          <rect width="400" height="280" fill="url(#ragBg)" />
          {/* Document chunk bars on left */}
          {[56, 86, 116, 146, 176].map((y, i) => (
            <g key={y}>
              <rect
                x="32"
                y={y}
                width={i % 2 === 0 ? 74 : 58}
                height="16"
                rx="3"
                fill="#6366F1"
                fillOpacity={i === 1 || i === 3 ? 0.42 : 0.18}
                stroke="#818CF8"
                strokeOpacity="0.5"
              />
              <line x1="108" y1={y + 8} x2="210" y2="124" stroke="#38BDF8" strokeOpacity={i === 1 || i === 3 ? 0.65 : 0.18} strokeWidth="1.2" />
            </g>
          ))}
          {/* Semantic vector node */}
          <circle cx="218" cy="124" r="36" fill="#38BDF8" fillOpacity="0.12" stroke="#38BDF8" strokeOpacity="0.65" strokeDasharray="5 4" />
          <circle cx="218" cy="124" r="10" fill="#38BDF8" />
          {/* Multilingual output branches */}
          <line x1="228" y1="124" x2="328" y2="82" stroke="#A5B4FC" strokeWidth="1.5" strokeOpacity="0.7" />
          <line x1="228" y1="124" x2="338" y2="124" stroke="#7DD3FC" strokeWidth="1.8" strokeOpacity="0.85" />
          <line x1="228" y1="124" x2="328" y2="168" stroke="#A5B4FC" strokeWidth="1.5" strokeOpacity="0.7" />
          {[
            [328, 82, '#818CF8'],
            [338, 124, '#FFFFFF'],
            [328, 168, '#38BDF8'],
          ].map(([cx, cy, c], i) => (
            <circle key={i} cx={cx as number} cy={cy as number} r="6.5" fill={c as string} />
          ))}
          <text x="24" y="258" fill="#C7D2FE" fillOpacity="0.78" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            CHUNKING · EMBEDDINGS · VECTOR RETRIEVAL
          </text>
        </svg>
      );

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
          <g stroke="#7DD3FC" strokeWidth="2.2" strokeLinecap="round">
            {[40, 56, 88, 124, 134, 172, 206, 218, 250, 290, 304, 336, 352].map((x, i) => (
              <line key={x} x1={x} y1={242} x2={x} y2={i % 3 === 0 ? 214 : 226} strokeOpacity={0.75} />
            ))}
          </g>
          <text x="24" y="264" fill="#7DD3FC" fillOpacity="0.75" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            POLARFIRE SoC · SPIKING NEURAL NETWORK
          </text>
        </svg>
      );

    case 'riva':
      // Digital SystemVerilog waveform lanes + diagnostic reticle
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
          <g fill="none" strokeWidth="2.2">
            <path d="M24 68 H56 V44 H88 V68 H120 V44 H152 V68 H184 V44 H216 V68 H248 V44 H280 V68 H312 V44 H344 V68 H376" stroke="#38BDF8" strokeOpacity="0.78" />
            <path d="M24 114 H104 V90 H232 V114 H304 V90 H376" stroke="#6366F1" strokeOpacity="0.9" />
            <path d="M24 150 H80 L92 138 H188 L200 150 L188 162 H92 L80 150 M200 150 H292 L304 138 H376 M292 150 L304 162 H376" stroke="#7DD3FC" strokeOpacity="0.65" />
            <path d="M24 198 H186 V176 H244 V198 H376" stroke="#E50914" strokeOpacity="0.9" />
          </g>
          <circle cx="215" cy="187" r="34" fill="none" stroke="#E50914" strokeOpacity="0.45" strokeDasharray="5 5" />
          <line x1="215" y1="30" x2="215" y2="230" stroke="#E50914" strokeOpacity="0.35" strokeDasharray="4 4" />
          <text x="24" y="258" fill="#BAE6FD" fillOpacity="0.75" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            SYSTEMVERILOG · LINT · WAVEFORM DEBUG
          </text>
        </svg>
      );

    case 'sram':
      // 22 nm FinFET fins & 6T gate layout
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
          <rect x="64" y="42" width="258" height="176" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeDasharray="6 4" />
          <text x="24" y="258" fill="#FCA5A5" fillOpacity="0.8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            22 nm FinFET · 6T BITCELL LAYOUT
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
          {[22, 46, 30, 68, 92, 54, 110, 74, 48, 86, 62, 102, 58, 38, 72, 44, 28].map((amp, i) => (
            <rect
              key={i}
              x={44 + i * 19}
              y={220 - amp * 0.4}
              width="8"
              height={amp * 0.8}
              rx="4"
              fill={i % 3 === 0 ? '#38BDF8' : '#818CF8'}
              fillOpacity={0.72}
            />
          ))}
          <text x="24" y="264" fill="#C4B5FD" fillOpacity="0.75" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            FPGA · VERILOG FSM · OFFLINE SPEECH
          </text>
        </svg>
      );
  }
}
