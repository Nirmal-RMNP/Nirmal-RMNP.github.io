import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
  disableParallax?: boolean;
}

export function ProjectVisual({
  project,
  className = '',
  disableParallax = false,
}: ProjectVisualProps) {
  const [imgError, setImgError] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  });

  const mediaY = useTransform(smoothProgress, [0, 1], ['-9%', '9%']);
  const schematicY = useTransform(smoothProgress, [0, 1], [-18, 18]);

  const shouldParallax = !disableParallax && !prefersReduced;

  if (project.imageUrl && !imgError) {
    return (
      <div
        ref={containerRef}
        className={`relative overflow-hidden bg-[#0c1629] ${className}`}
      >
        <motion.div
          style={shouldParallax ? { y: mediaY } : undefined}
          className="h-[118%] w-full -translate-y-[8%] will-change-transform"
        >
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]">
            <img
              src={project.imageUrl}
              alt={project.imageAlt || project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`h-full w-full ${project.imageClassName ?? 'object-cover object-center'}`}
            />
          </div>
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d19]/70 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center overflow-hidden bg-[#0c1526] p-6 ${className}`}
      aria-label={`${project.title} technical schematic diagram`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <motion.div
        style={shouldParallax ? { y: schematicY } : undefined}
        className="relative z-10 flex h-full w-full items-center justify-center will-change-transform"
      >
        {project.schematicType === 'fsk' && (
          <svg viewBox="0 0 360 180" className="h-full w-full max-h-48 text-[#eef3fb]">
            <text x="16" y="24" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
              DATA IN [0 1 0 1]
            </text>
            <path
              d="M 16 56 H 80 V 36 H 165 V 56 H 250 V 36 H 344"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.75"
            />
            <text x="16" y="96" fill="#67e8f9" fontSize="10" fontFamily="JetBrains Mono, monospace">
              NE555 FSK CARRIER OUT
            </text>
            <path
              d="M 16 130 Q 24 105 32 130 T 48 130 T 64 130 T 80 130 Q 84 105 88 130 T 96 130 T 104 130 T 112 130 T 120 130 T 128 130 T 136 130 T 144 130 T 152 130 T 160 130 T 165 130 Q 173 105 181 130 T 197 130 T 213 130 T 229 130 T 245 130 Q 250 105 254 130 T 262 130 T 270 130 T 278 130 T 286 130 T 294 130 T 302 130 T 310 130 T 318 130 T 326 130 T 334 130 T 344 130"
              fill="none"
              stroke="#67e8f9"
              strokeWidth="2"
            />
            <line x1="80" y1="28" x2="80" y2="156" stroke="#1e293b" strokeDasharray="3 3" />
            <line x1="165" y1="28" x2="165" y2="156" stroke="#1e293b" strokeDasharray="3 3" />
            <line x1="250" y1="28" x2="250" y2="156" stroke="#1e293b" strokeDasharray="3 3" />
          </svg>
        )}

        {project.schematicType === 'conveyor' && (
          <svg viewBox="0 0 360 180" className="h-full w-full max-h-48">
            <rect x="20" y="32" width="84" height="44" rx="4" fill="#101b2e" stroke="#334155" />
            <text x="34" y="58" fill="#eef3fb" fontSize="11" fontFamily="JetBrains Mono, monospace">
              PLC CPU
            </text>
            <path d="M 104 54 H 152" stroke="#67e8f9" strokeWidth="1.75" />
            <rect x="152" y="32" width="90" height="44" rx="4" fill="#101b2e" stroke="#67e8f9" />
            <text x="166" y="58" fill="#67e8f9" fontSize="11" fontFamily="JetBrains Mono, monospace">
              LADDER T/C
            </text>
            <path d="M 242 54 H 286 V 114" stroke="#94a3b8" strokeWidth="1.75" fill="none" />
            <rect x="24" y="114" width="210" height="24" rx="12" fill="#101b2e" stroke="#334155" />
            <circle cx="40" cy="126" r="5" fill="#67e8f9" />
            <circle cx="218" cy="126" r="5" fill="#38bdf8" />
            <rect x="92" y="96" width="28" height="18" fill="#eef3fb" opacity="0.85" />
            <rect x="260" y="114" width="76" height="42" rx="4" fill="#101b2e" stroke="#334155" />
            <text x="275" y="139" fill="#eef3fb" fontSize="11" fontFamily="JetBrains Mono, monospace">
              LIFT M1
            </text>
          </svg>
        )}

        {project.schematicType === 'cafe' && (
          <svg viewBox="0 0 360 180" className="h-full w-full max-h-48">
            <rect x="24" y="34" width="96" height="48" rx="4" fill="#101b2e" stroke="#334155" />
            <text x="38" y="55" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">
              ZONE SENSORS
            </text>
            <text x="38" y="70" fill="#eef3fb" fontSize="11" fontFamily="JetBrains Mono, monospace">
              TEMP · RH
            </text>
            <path d="M 120 58 H 164" stroke="#67e8f9" strokeWidth="1.75" strokeDasharray="4 3" />
            <rect x="164" y="34" width="78" height="48" rx="4" fill="#101b2e" stroke="#67e8f9" />
            <text x="182" y="62" fill="#67e8f9" fontSize="11" fontFamily="JetBrains Mono, monospace">
              ESP32
            </text>
            <path d="M 242 58 H 282 V 114" stroke="#94a3b8" strokeWidth="1.75" fill="none" />
            <path
              d="M 28 142 L 72 132 L 118 136 L 164 120 L 210 124 L 254 114 L 332 114"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2"
            />
            <text x="28" y="164" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
              LIVE AMBIENT STREAM · THE CAFE
            </text>
          </svg>
        )}

        {project.schematicType === 'plc' && (
          <svg viewBox="0 0 360 180" className="h-full w-full max-h-48">
            <line x1="36" y1="26" x2="36" y2="154" stroke="#94a3b8" strokeWidth="2.5" />
            <line x1="324" y1="26" x2="324" y2="154" stroke="#94a3b8" strokeWidth="2.5" />
            <line x1="36" y1="54" x2="108" y2="54" stroke="#eef3fb" strokeWidth="1.5" />
            <line x1="108" y1="42" x2="108" y2="66" stroke="#67e8f9" strokeWidth="2" />
            <line x1="126" y1="42" x2="126" y2="66" stroke="#67e8f9" strokeWidth="2" />
            <line x1="126" y1="54" x2="246" y2="54" stroke="#eef3fb" strokeWidth="1.5" />
            <circle cx="264" cy="54" r="14" fill="none" stroke="#38bdf8" strokeWidth="2" />
            <line x1="278" y1="54" x2="324" y2="54" stroke="#eef3fb" strokeWidth="1.5" />
            <line x1="36" y1="118" x2="160" y2="118" stroke="#eef3fb" strokeWidth="1.5" />
            <rect x="160" y="102" width="52" height="32" rx="3" fill="#101b2e" stroke="#334155" />
            <text x="172" y="122" fill="#eef3fb" fontSize="10" fontFamily="JetBrains Mono, monospace">
              TON
            </text>
            <line x1="212" y1="118" x2="324" y2="118" stroke="#eef3fb" strokeWidth="1.5" />
          </svg>
        )}

        {project.schematicType === 'scada' && (
          <svg viewBox="0 0 360 180" className="h-full w-full max-h-48">
            <rect x="26" y="28" width="308" height="124" rx="6" fill="#0b1324" stroke="#334155" />
            <rect x="44" y="48" width="66" height="82" rx="3" fill="#101b2e" stroke="#334155" />
            <rect x="44" y="84" width="66" height="46" fill="#38bdf8" fillOpacity="0.28" />
            <text x="54" y="70" fill="#eef3fb" fontSize="10" fontFamily="JetBrains Mono, monospace">
              78.4%
            </text>
            <path d="M 110 88 H 184" stroke="#67e8f9" strokeWidth="2" />
            <polygon points="184,82 198,88 184,94" fill="#67e8f9" />
            <rect x="210" y="48" width="104" height="36" rx="3" fill="#101b2e" stroke="#334155" />
            <text x="224" y="70" fill="#67e8f9" fontSize="10" fontFamily="JetBrains Mono, monospace">
              VALVE: OPEN
            </text>
            <rect x="210" y="96" width="104" height="34" rx="3" fill="#101b2e" stroke="#334155" />
            <text x="224" y="117" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
              ALARM: 0 ACT
            </text>
          </svg>
        )}

        {project.schematicType === 'dispenser' && (
          <div className="text-center">
            <p className="font-mono-tech text-xs text-[#67e8f9]">PROJECT 01</p>
            <p className="mt-1 font-display text-lg font-bold text-[#eef3fb]">{project.title}</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
