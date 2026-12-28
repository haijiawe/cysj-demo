import type { World } from "../types";

export function WorldArt({ world, muted = false }: { world: World; muted?: boolean }) {
  const id = world.id;
  if (world.art === "harbor") {
    return (
      <svg className="world-art" viewBox="0 0 400 180" role="img" aria-label={`${world.name} 场景插画`}>
        <defs>
          <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#123843" />
            <stop offset="100%" stopColor="#0a151d" />
          </linearGradient>
          <radialGradient id={`glow-${id}`} cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor="#f3c883" stopOpacity=".9" />
            <stop offset="100%" stopColor="#f3c883" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="180" fill={`url(#bg-${id})`} />
        <g opacity={muted ? 0.4 : 0.75}>
          <circle cx="302" cy="52" r="44" fill={`url(#glow-${id})`} />
          <circle cx="302" cy="52" r="17" fill="#f5d59c" />
          <path d="M0 126c48-14 82 10 128 2s74-24 122-10 102 4 150-4v66H0z" fill="#08131a" />
          <path d="M0 148c60-10 96 8 150 2s92-14 140-4 80 6 110 2v32H0z" fill="#0b1f27" />
          <g transform="translate(62 36)">
            <rect x="28" y="26" width="46" height="96" rx="3" fill="#17313b" />
            <path d="M22 30l29-24 29 24z" fill="#204653" />
            <rect x="46" y="44" width="10" height="10" rx="5" fill="#f3c883" />
            <circle cx="51" cy="86" r="17" fill="none" stroke="#f3c883" strokeWidth="2.5" />
            <path d="M51 86V76M51 86l7 4" stroke="#f3c883" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="44" y="108" width="14" height="14" rx="2" fill="#0b1f27" />
          </g>
          <g stroke="#e8b878" strokeWidth="1.2" opacity=".5">
            <path d="M170 118h120M180 128h100M192 138h76" />
          </g>
          <g fill="#e8b878" opacity=".7">
            <circle cx="176" cy="96" r="2" /><circle cx="342" cy="108" r="2" /><circle cx="358" cy="86" r="1.5" />
            <circle cx="238" cy="72" r="1.5" /><circle cx="120" cy="78" r="1.5" />
          </g>
        </g>
      </svg>
    );
  }
  if (world.art === "orbit") {
    return (
      <svg className="world-art" viewBox="0 0 400 180" role="img" aria-label={`${world.name} 场景插画`}>
        <defs>
          <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#272058" />
            <stop offset="100%" stopColor="#0d1027" />
          </linearGradient>
          <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff9bc4" stopOpacity=".75" />
            <stop offset="100%" stopColor="#ff9bc4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="180" fill={`url(#bg-${id})`} />
        <g opacity={muted ? 0.45 : 0.9}>
          <g fill="#fff">
            <circle cx="42" cy="34" r="1.4" /><circle cx="96" cy="66" r="1" /><circle cx="138" cy="28" r="1.6" />
            <circle cx="196" cy="54" r="1" /><circle cx="252" cy="26" r="1.4" /><circle cx="336" cy="40" r="1.8" />
            <circle cx="364" cy="96" r="1" /><circle cx="62" cy="112" r="1" /><circle cx="306" cy="136" r="1.2" />
            <circle cx="150" cy="122" r=".9" />
          </g>
          <circle cx="282" cy="58" r="40" fill={`url(#glow-${id})`} />
          <path d="M282 40l5.5 13.5 13.5 5.5-13.5 5.5L282 78l-5.5-13.5L263 59l13.5-5.5L282 40z" fill="#ffd0e3" />
          <ellipse cx="282" cy="59" rx="72" ry="22" fill="none" stroke="#ff9bc4" strokeWidth="1.2" opacity=".5" transform="rotate(-16 282 59)" />
          <g transform="translate(64 84)">
            <path d="M0 74V34l70-30 70 30v40z" fill="#161a3e" stroke="#6f7bd6" strokeOpacity=".45" />
            <path d="M70 4l34 14-34-2-34 2z" fill="#2a2e69" />
            <path d="M70 4v-10" stroke="#9fb0ff" strokeWidth="2" strokeLinecap="round" />
            <path d="M70 28a18 18 0 1018 18h-18V28z" fill="#ff9bc4" />
            <path d="M70 28v18h18A18 18 0 0070 28z" fill="#ffd0e3" />
            <rect x="54" y="58" width="12" height="16" rx="2" fill="#9fb0ff" opacity=".5" />
            <rect x="74" y="58" width="12" height="16" rx="2" fill="#9fb0ff" opacity=".5" />
          </g>
          <path d="M0 160c72-12 120 2 180-2s108-12 220-2v24H0z" fill="#0a0c20" />
        </g>
      </svg>
    );
  }
  return (
    <svg className="world-art" viewBox="0 0 400 180" role="img" aria-label={`${world.name} 场景插画`}>
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a1628" />
          <stop offset="100%" stopColor="#120b12" />
        </linearGradient>
        <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd27a" stopOpacity=".9" />
          <stop offset="100%" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="180" fill={`url(#bg-${id})`} />
      <g opacity={muted ? 0.4 : 0.88}>
        <circle cx="252" cy="88" r="88" fill={`url(#glow-${id})`} />
        <path d="M0 146c56-18 98 4 148-2s94-22 134-8 82 4 118 0v44H0z" fill="#0e080f" />
        <g transform="translate(150 52)">
          <path d="M10 76L54 20h72l44 56z" fill="#1f1018" />
          <path d="M46 24h88l-10-12H56z" fill="#2f1821" />
          <rect x="66" y="42" width="16" height="18" rx="2" fill="#ffd27a" opacity=".85" />
          <rect x="98" y="42" width="16" height="18" rx="2" fill="#ffd27a" opacity=".85" />
          <rect x="80" y="64" width="18" height="32" fill="#0e080f" />
          <path d="M44 76h98" stroke="#f2c56b" strokeWidth="1.5" opacity=".45" />
        </g>
        <g transform="translate(96 70)">
          <path d="M0 0v38" stroke="#f2c56b" strokeWidth="2" strokeLinecap="round" />
          <path d="M-8 0h16l-5-9h-6z" fill="#2a1720" stroke="#f2c56b" strokeWidth="1.2" />
          <circle cx="0" cy="5" r="15" fill={`url(#glow-${id})`} />
        </g>
        <g fill="#f2c56b" opacity=".55">
          <circle cx="58" cy="52" r="1.5" /><circle cx="328" cy="64" r="1.8" /><circle cx="352" cy="104" r="1.2" />
          <circle cx="116" cy="126" r="1.2" /><circle cx="296" cy="132" r="1.4" />
        </g>
      </g>
    </svg>
  );
}