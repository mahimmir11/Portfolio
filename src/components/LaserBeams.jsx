export default function LaserBeams() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle near-black green atmospheric base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 66% 52%, rgba(198, 243, 107, 0.075) 0%, rgba(13, 16, 11, 0.45) 38%, rgba(8, 9, 7, 0.96) 76%)',
        }}
      />

      {/* Minimal technical grid */}
      <div className="tech-grid-bg absolute inset-0 opacity-75" />

      {/* Beam Layer 1: Wide soft bloom behind primary diagonals (simplified on mobile for performance) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="animate-beam-pulse hidden sm:block absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="beamGlowA" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C6F36B" stopOpacity="0" />
            <stop offset="45%" stopColor="#C6F36B" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#A6D957" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C6F36B" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="beamGlowB" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C6F36B" stopOpacity="0.08" />
            <stop offset="52%" stopColor="#C6F36B" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#C6F36B" stopOpacity="0" />
          </linearGradient>
          <filter id="softBloom" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>

        <line
          x1="280"
          y1="920"
          x2="1390"
          y2="40"
          stroke="url(#beamGlowA)"
          strokeWidth="16"
          filter="url(#softBloom)"
        />
        <line
          x1="340"
          y1="-20"
          x2="1180"
          y2="920"
          stroke="url(#beamGlowB)"
          strokeWidth="14"
          filter="url(#softBloom)"
        />
      </svg>

      {/* Beam Layer 2: Crisp glowing diagonal beam A (bottom-left to top-right) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="animate-beam-one absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="laserSharpA" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C6F36B" stopOpacity="0.02" />
            <stop offset="32%" stopColor="#C6F36B" stopOpacity="0.35" />
            <stop offset="58%" stopColor="#C6F36B" stopOpacity="0.82" />
            <stop offset="85%" stopColor="#A6D957" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#C6F36B" stopOpacity="0.1" />
          </linearGradient>
          <filter id="laserHalo" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <line
          x1="280"
          y1="920"
          x2="1390"
          y2="40"
          stroke="url(#laserSharpA)"
          strokeWidth="2"
          filter="url(#laserHalo)"
        />
      </svg>

      {/* Beam Layer 3: Crisp glowing diagonal beam B (top-left-center to bottom-right) + subtle left arc */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="animate-beam-two absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="laserSharpB" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C6F36B" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#C6F36B" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#A6D957" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="leftArc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C6F36B" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#C6F36B" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#C6F36B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1="340"
          y1="-20"
          x2="1180"
          y2="920"
          stroke="url(#laserSharpB)"
          strokeWidth="1.6"
        />
        {/* Delicate ambient hairline curve on the left matching reference depth */}
        <path
          d="M -20 320 Q 260 440 460 760"
          fill="none"
          stroke="url(#leftArc)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Soft dark vignette along bottom & left edges so foreground text stays razor sharp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(8,9,7,0.62) 0%, rgba(8,9,7,0.18) 48%, rgba(8,9,7,0.1) 100%), linear-gradient(180deg, rgba(8,9,7,0.35) 0%, transparent 18%, transparent 82%, #080907 100%)',
        }}
      />
    </div>
  );
}
