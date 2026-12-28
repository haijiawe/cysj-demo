import type { World } from "../types";

export function WorldArt({ world, muted = false }: { world: World; muted?: boolean }) {
  const id = world.id;
  const label = `${world.name} 场景插画`;

  if (world.art === "journey") {
    return (
      <svg className="world-art" viewBox="0 0 400 180" role="img" aria-label={label}>
        <defs>
          <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4a2c0b" />
            <stop offset="100%" stopColor="#120a04" />
          </linearGradient>
          <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffd36b" stopOpacity=".95" />
            <stop offset="100%" stopColor="#ffd36b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="180" fill={`url(#bg-${id})`} />
        <g opacity={muted ? 0.45 : 0.92}>
          <circle cx="296" cy="62" r="76" fill={`url(#glow-${id})`} />
          <circle cx="296" cy="62" r="30" fill="#ffd36b" />
          <path d="M0 132c44-22 86-18 126-4s72 12 114-6 96-16 160-2v60H0z" fill="#2a1708" />
          <path d="M0 154c58-14 104-4 154 2s98-8 148-10 72 0 98 6v28H0z" fill="#140b04" />
          <g transform="translate(56 34)">
            <path d="M18 112V64l40-20 40 20v48z" fill="#231108" />
            <path d="M8 68l50-25 50 25z" fill="#3b1d0b" />
            <path d="M22 46l36-18 36 18z" fill="#4a2610" />
            <rect x="38" y="82" width="11" height="14" rx="2" fill="#ffd36b" opacity=".9" />
            <rect x="67" y="82" width="11" height="14" rx="2" fill="#ffd36b" opacity=".9" />
            <rect x="51" y="98" width="14" height="14" fill="#140b04" />
          </g>
          <g transform="translate(246 30) rotate(18)">
            <rect x="0" y="0" width="7" height="132" rx="3.5" fill="#f4b63f" />
            <rect x="-2" y="10" width="11" height="12" rx="2" fill="#ffd36b" />
            <rect x="-2" y="110" width="11" height="12" rx="2" fill="#ffd36b" />
          </g>
          <g fill="none" stroke="#f4b63f" strokeWidth="1.4" strokeLinecap="round" opacity=".4">
            <path d="M156 52c12-10 26-10 36 0s24 10 36 0" />
            <path d="M170 38c10-8 20-8 30 0s20 8 30 0" />
          </g>
          <g fill="#f4b63f" opacity=".55">
            <circle cx="92" cy="34" r="1.6" /><circle cx="186" cy="24" r="1.2" /><circle cx="342" cy="30" r="1.4" />
            <circle cx="366" cy="118" r="1.2" /><circle cx="210" cy="112" r="1" />
          </g>
        </g>
      </svg>
    );
  }

  if (world.art === "three-kingdoms") {
    return (
      <svg className="world-art" viewBox="0 0 400 180" role="img" aria-label={label}>
        <defs>
          <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4a1a15" />
            <stop offset="100%" stopColor="#150808" />
          </linearGradient>
          <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff8a6b" stopOpacity=".85" />
            <stop offset="100%" stopColor="#ff8a6b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="180" fill={`url(#bg-${id})`} />
        <g opacity={muted ? 0.42 : 0.92}>
          <circle cx="322" cy="46" r="58" fill={`url(#glow-${id})`} />
          <circle cx="322" cy="46" r="22" fill="#e4634f" />
          <path d="M0 112c50-26 92-28 140-12s92 16 144-6 94-14 116-4v90H0z" fill="#2a0f0d" />
          <g fill="#190908">
            <rect x="0" y="126" width="400" height="54" />
            <path d="M0 126h30v-10h22v10h36v-10h22v10h36v-10h22v10h38v-10h22v10h36v-10h22v10h36v-10h22v10h38v-10h22v10h24v54H0z" />
          </g>
          <g transform="translate(72 56)">
            <rect x="0" y="0" width="3" height="92" fill="#6b3a2e" />
            <path d="M3 4h60l-10 15 10 15H3z" fill="#e4634f" />
            <circle cx="20" cy="19" r="5" fill="#ffd0b8" opacity=".7" />
          </g>
          <g transform="translate(204 70)">
            <rect x="0" y="0" width="3" height="78" fill="#6b3a2e" />
            <path d="M3 4h50l-8 12 8 12H3z" fill="#b33a2e" />
          </g>
          <g stroke="#e4634f" strokeWidth="1.3" opacity=".45">
            <path d="M12 166c56-10 90 6 140 0s96-10 140 0 70 2 96-4" />
            <path d="M24 174c52-8 88 4 132 0s92-8 136 0 68 0 84-2" />
          </g>
          <g transform="translate(302 88) rotate(-26)">
            <rect x="0" y="0" width="3" height="74" fill="#c9a37a" />
            <path d="M-3 0h9l-4.5-12z" fill="#ffb08f" />
          </g>
        </g>
      </svg>
    );
  }

  if (world.art === "water-margin") {
    return (
      <svg className="world-art" viewBox="0 0 400 180" role="img" aria-label={label}>
        <defs>
          <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#174238" />
            <stop offset="100%" stopColor="#07110e" />
          </linearGradient>
          <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe3a3" stopOpacity=".85" />
            <stop offset="100%" stopColor="#ffe3a3" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="180" fill={`url(#bg-${id})`} />
        <g opacity={muted ? 0.45 : 0.9}>
          <circle cx="312" cy="46" r="48" fill={`url(#glow-${id})`} />
          <circle cx="312" cy="46" r="20" fill="#ffe9b8" />
          <path d="M0 122c42-16 82-16 122-2s86 12 134-4 98-10 144 2v62H0z" fill="#0a1e19" />
          <g fill="none" stroke="#7fc9a4" strokeWidth="1.2" opacity=".4">
            <path d="M20 150c48-8 78 6 126 0s84-8 124 0 68 4 92-2" />
            <path d="M44 162c42-6 72 4 112 0s78-6 114 0 58 2 78-2" />
            <path d="M16 174c56-6 96 2 142 0s78-4 114 0 64 0 88-2" />
          </g>
          <g transform="translate(150 112)">
            <path d="M0 22c18 8 76 8 96-2l-12 16H14z" fill="#07110e" />
            <path d="M40 22V6l28 10-28 6z" fill="#12352d" />
            <g transform="translate(66 2)">
              <rect x="0" y="0" width="2" height="20" fill="#c8b389" />
              <circle cx="1" cy="14" r="10" fill={`url(#glow-${id})`} />
              <rect x="-2" y="10" width="7" height="9" rx="1.5" fill="#ffd27a" />
            </g>
          </g>
          <g stroke="#7fc9a4" strokeWidth="1.5" fill="none" opacity=".55">
            <path d="M56 140c-2-18 2-34 10-48" />
            <path d="M76 144c0-16 4-28 12-38" />
            <path d="M92 146c-2-12 0-22 6-30" />
          </g>
          <g fill="#ffe9b8" opacity=".55">
            <circle cx="94" cy="34" r="1.5" /><circle cx="180" cy="28" r="1.2" /><circle cx="246" cy="58" r="1" />
          </g>
        </g>
      </svg>
    );
  }

  if (world.art === "red-chamber") {
    return (
      <svg className="world-art" viewBox="0 0 400 180" role="img" aria-label={label}>
        <defs>
          <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4d1b34" />
            <stop offset="100%" stopColor="#150710" />
          </linearGradient>
          <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffc4d8" stopOpacity=".85" />
            <stop offset="100%" stopColor="#ffc4d8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="180" fill={`url(#bg-${id})`} />
        <g opacity={muted ? 0.45 : 0.92}>
          <circle cx="312" cy="46" r="54" fill={`url(#glow-${id})`} />
          <circle cx="312" cy="46" r="22" fill="#ffdbe6" />
          <path d="M0 146c58-14 98 0 148-6s92-18 134-8 82 6 118 2v42H0z" fill="#1b0913" />
          <g transform="translate(128 68)">
            <path d="M8 64h106v46H8z" fill="#2c101d" />
            <path d="M-6 64l64-28 64 28z" fill="#3e1628" />
            <path d="M18 50l40-18 40 18z" fill="#4d1d33" />
            <rect x="28" y="74" width="12" height="22" rx="2" fill="#f08ca8" opacity=".75" />
            <rect x="82" y="74" width="12" height="22" rx="2" fill="#f08ca8" opacity=".75" />
            <rect x="56" y="84" width="14" height="26" fill="#140710" />
          </g>
          <g transform="translate(48 34)">
            <path d="M0 76C34 50 78 38 122 26" fill="none" stroke="#f08ca8" strokeWidth="2" opacity=".65" />
            <g fill="#ffb3c9">
              <circle cx="28" cy="58" r="4" /><circle cx="48" cy="48" r="5" /><circle cx="70" cy="40" r="4" />
              <circle cx="92" cy="34" r="5" /><circle cx="112" cy="28" r="3.5" />
            </g>
            <g fill="#ffd7e3" opacity=".8">
              <circle cx="16" cy="40" r="2" /><circle cx="40" cy="70" r="2" /><circle cx="84" cy="62" r="2" />
              <circle cx="122" cy="58" r="2" />
            </g>
          </g>
          <g fill="#ffb3c9" opacity=".5">
            <circle cx="168" cy="142" r="2.5" /><circle cx="208" cy="120" r="2" /><circle cx="268" cy="142" r="2" />
            <circle cx="342" cy="104" r="1.6" />
          </g>
        </g>
      </svg>
    );
  }

  if (world.art === "wuxia") {
    return (
      <svg className="world-art" viewBox="0 0 400 180" role="img" aria-label={label}>
        <defs>
          <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#243746" />
            <stop offset="100%" stopColor="#0a1015" />
          </linearGradient>
          <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#bfe2ff" stopOpacity=".8" />
            <stop offset="100%" stopColor="#bfe2ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="180" fill={`url(#bg-${id})`} />
        <g opacity={muted ? 0.42 : 0.9}>
          <circle cx="286" cy="50" r="62" fill={`url(#glow-${id})`} />
          <circle cx="286" cy="50" r="20" fill="#d8ecff" opacity=".9" />
          <path d="M0 132l64-52 54 34 70-58 74 48 58-30 80 50v56H0z" fill="#101c26" />
          <path d="M0 154l84-36 66 26 72-40 74 30 104-34v80H0z" fill="#0a1118" />
          <g transform="translate(202 38)">
            <circle cx="0" cy="42" r="40" fill={`url(#glow-${id})`} opacity=".7" />
            <path d="M0 0l4 12 8 2-8 2-4 12-4-12-8-2 8-2z" fill="#e6f4ff" />
            <rect x="-2.5" y="26" width="5" height="76" rx="2.5" fill="#cfe6f7" />
            <rect x="-13" y="96" width="26" height="4" rx="2" fill="#9cc8e8" />
            <rect x="-1.5" y="100" width="3" height="24" fill="#5e7e96" />
            <path d="M3 112c12 3 18 8 22 16-8-4-14-6-22-6z" fill="#9cc8e8" opacity=".8" />
          </g>
          <g transform="translate(46 64)">
            <path d="M0 40l48-20 48 20z" fill="#13222e" />
            <path d="M14 40h68v14H14z" fill="#0d1821" />
            <rect x="18" y="46" width="6" height="8" fill="#9cc8e8" opacity=".6" />
            <rect x="72" y="46" width="6" height="8" fill="#9cc8e8" opacity=".6" />
          </g>
          <g stroke="#bfe2ff" strokeWidth="1" opacity=".22">
            <path d="M36 14l-12 34M78 10l-14 38M126 24l-10 28M330 18l-12 32M360 34l-10 26" />
          </g>
          <path d="M0 120c72-14 118 2 178-4s106-16 222-4v14c-110-8-158 2-224 6s-108 4-176-2z" fill="#cfe6f7" opacity=".06" />
        </g>
      </svg>
    );
  }

  if (world.art === "mystery") {
    return (
      <svg className="world-art" viewBox="0 0 400 180" role="img" aria-label={label}>
        <defs>
          <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#263242" />
            <stop offset="100%" stopColor="#090c11" />
          </linearGradient>
          <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffd58a" stopOpacity=".9" />
            <stop offset="100%" stopColor="#ffd58a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="180" fill={`url(#bg-${id})`} />
        <g opacity={muted ? 0.42 : 0.92}>
          <circle cx="330" cy="48" r="64" fill={`url(#glow-${id})`} opacity=".75" />
          <g fill="#0d121a">
            <rect x="26" y="54" width="150" height="116" />
            <path d="M26 54l75-30 75 30z" />
            <rect x="62" y="26" width="16" height="30" />
          </g>
          <g fill="#d4b66a">
            <rect x="52" y="82" width="18" height="24" rx="2" opacity=".75" />
            <rect x="98" y="82" width="18" height="24" rx="2" opacity=".85" />
            <rect x="142" y="82" width="18" height="24" rx="2" opacity=".55" />
            <rect x="98" y="124" width="20" height="34" rx="2" opacity=".5" />
          </g>
          <g transform="translate(306 68)">
            <rect x="-2" y="0" width="4" height="104" fill="#0b1017" />
            <path d="M-18 0h36l-10-12h-16z" fill="#0b1017" />
            <circle cx="0" cy="8" r="18" fill={`url(#glow-${id})`} />
            <rect x="-6" y="0" width="12" height="16" rx="3" fill="#ffd58a" opacity=".9" />
          </g>
          <g transform="translate(206 102)">
            <circle cx="0" cy="0" r="8" fill="#0b1017" />
            <path d="M-15 -6h30l-6-10h-18z" fill="#0b1017" />
            <path d="M-11 10c2-8 6-12 11-12s9 4 11 12l4 44h-30z" fill="#0b1017" />
          </g>
          <path d="M0 152c64-8 102 6 162 2s108-8 168-2 58 0 70-2v30H0z" fill="#06090d" />
          <g stroke="#d4b66a" strokeWidth="1.2" opacity=".3">
            <path d="M18 160c40-6 66 4 100 0s70-6 104 0 60 2 80-2" />
            <path d="M292 160c20 0 36 2 52 0" />
          </g>
          <g stroke="#9fb7d8" strokeWidth="1" opacity=".22">
            <path d="M48 8l-14 42M112 6l-14 42M176 12l-14 42M242 8l-14 42M352 14l-14 42" />
          </g>
          <path d="M0 104c84-14 128 8 194 2s120-16 206-2v12c-86-12-142 2-206 6s-112 4-194-2z" fill="#9fb7d8" opacity=".06" />
        </g>
      </svg>
    );
  }

  if (world.art === "scifi") {
    return (
      <svg className="world-art" viewBox="0 0 400 180" role="img" aria-label={label}>
        <defs>
          <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#122a4a" />
            <stop offset="100%" stopColor="#050812" />
          </linearGradient>
          <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7fe3ff" stopOpacity=".9" />
            <stop offset="100%" stopColor="#7fe3ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="180" fill={`url(#bg-${id})`} />
        <g opacity={muted ? 0.45 : 0.95}>
          <g fill="#dff6ff">
            <circle cx="42" cy="30" r="1.4" /><circle cx="92" cy="56" r="1" /><circle cx="150" cy="24" r="1.5" />
            <circle cx="214" cy="42" r="1" /><circle cx="252" cy="20" r="1.3" /><circle cx="348" cy="112" r="1.2" />
            <circle cx="62" cy="102" r="1" /><circle cx="178" cy="74" r="1" />
          </g>
          <circle cx="318" cy="44" r="48" fill={`url(#glow-${id})`} opacity=".6" />
          <circle cx="318" cy="44" r="24" fill="#2b6087" />
          <ellipse cx="318" cy="44" rx="42" ry="10" fill="none" stroke="#7fe3ff" strokeWidth="1.5" opacity=".6" transform="rotate(-18 318 44)" />
          <g transform="translate(84 74)">
            <path d="M0 20l42-14 96 6-26 22-84 4z" fill="#17324c" />
            <path d="M42 6l28-14 14 14-18 6z" fill="#234b6d" />
            <circle cx="18" cy="26" r="8" fill="#7fe3ff" opacity=".25" />
            <circle cx="18" cy="26" r="3.5" fill="#b8f1ff" />
            <path d="M138 18l34 8-34 4z" fill="#7fe3ff" opacity=".35" />
            <path d="M138 32l34-4-34 8z" fill="#7fe3ff" opacity=".2" />
          </g>
          <g stroke="#7fe3ff" strokeWidth="1" opacity=".28">
            <path d="M0 150h400M0 158h400M0 168h400" />
            <path d="M60 146l-24 34M144 146l-16 34M236 146l-8 34M326 146l8 34" />
          </g>
          <circle cx="84" cy="150" r="54" fill={`url(#glow-${id})`} opacity=".22" />
        </g>
      </svg>
    );
  }

  // fantasy：星辉学院
  return (
    <svg className="world-art" viewBox="0 0 400 180" role="img" aria-label={label}>
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#35205a" />
          <stop offset="100%" stopColor="#0c0818" />
        </linearGradient>
        <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d6b0ff" stopOpacity=".9" />
          <stop offset="100%" stopColor="#d6b0ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="180" fill={`url(#bg-${id})`} />
      <g opacity={muted ? 0.45 : 0.94}>
        <g fill="#f4e8ff">
          <circle cx="46" cy="32" r="1.5" /><circle cx="108" cy="22" r="1" /><circle cx="170" cy="42" r="1.3" />
          <circle cx="238" cy="26" r="1" /><circle cx="338" cy="30" r="1.6" /><circle cx="366" cy="92" r="1.1" />
          <circle cx="70" cy="102" r="1.1" />
        </g>
        <circle cx="310" cy="48" r="58" fill={`url(#glow-${id})`} opacity=".55" />
        <path d="M310 28a20 20 0 100 40 16 16 0 110-40z" fill="#f1ddff" />
        <g transform="translate(128 46)">
          <ellipse cx="62" cy="118" rx="72" ry="14" fill="#1e1233" />
          <path d="M28 118l8-66h52l8 66z" fill="#2a1946" />
          <path d="M26 54l36-28 36 28z" fill="#3d2563" />
          <path d="M58 34l4-26 4 26z" fill="#c49bff" />
          <rect x="44" y="70" width="9" height="14" rx="2" fill="#e6ccff" opacity=".9" />
          <rect x="70" y="70" width="9" height="14" rx="2" fill="#e6ccff" opacity=".9" />
          <rect x="57" y="96" width="12" height="22" rx="2" fill="#140b24" />
          <g fill="none" stroke="#c49bff" strokeWidth="1.4" opacity=".55">
            <ellipse cx="62" cy="118" rx="92" ry="20" />
            <ellipse cx="62" cy="118" rx="112" ry="26" />
          </g>
        </g>
        <g fill="#31204e">
          <path d="M22 142l14-8 12 8-12 14-14-14z" />
          <path d="M344 130l10-6 9 6-9 10-10-10z" />
          <path d="M92 154l8-5 8 5-8 9-8-9z" />
        </g>
        <g fill="#c49bff" opacity=".4">
          <circle cx="112" cy="120" r="2" /><circle cx="250" cy="102" r="1.6" /><circle cx="372" cy="142" r="1.8" />
        </g>
      </g>
    </svg>
  );
}