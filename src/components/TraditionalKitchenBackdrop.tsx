import React from 'react';

/**
 * Scene 4 Background: Dramatic Traditional Chitrali Wooden Kitchen
 * Dark warm brown wood textures, soft volumetric hearth/lantern glow,
 * subtle depth silhouettes of kitchen vessels, and a carved wooden pedestal
 * positioned accurately in the lower center for the pickle jar to settle on.
 */
export const TraditionalKitchenBackdrop: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#190F09] pointer-events-none select-none">
      {/* Rich Dark Warm Wood Wall Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 65% at 50% 42%, rgba(92, 56, 30, 0.55) 0%, rgba(42, 24, 14, 0.88) 55%, rgba(20, 11, 6, 1) 100%)',
        }}
      />

      {/* Subtle Vertical Timber Planks & Carved Traditional Kitchen Texture */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-35"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="plankShade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#140B06" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#4A2E1A" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#120905" stopOpacity="0.75" />
          </linearGradient>
        </defs>

        {/* Vertical Hand-Hewn Wooden Wall Planks */}
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 120}, 0)`}>
            <rect x="0" y="0" width="118" height="900" fill="url(#plankShade)" />
            <line x1="119" y1="0" x2="119" y2="900" stroke="#0C0603" strokeWidth="2" />
            <path
              d={`M${30 + (i % 3) * 18} 0 Q${45 - (i % 2) * 15} 450 ${28 + (i % 4) * 10} 900`}
              fill="none"
              stroke="#6B4428"
              strokeWidth="1"
              opacity="0.22"
            />
          </g>
        ))}

        {/* Traditional Carved Wooden Shelf in Soft Background Depth */}
        <rect x="80" y="250" width="440" height="18" rx="3" fill="#2A190E" opacity="0.8" />
        <rect x="920" y="250" width="440" height="18" rx="3" fill="#2A190E" opacity="0.8" />

        {/* Subtle Silhouettes of Traditional Clay & Brass Vessels on Left Shelf */}
        <g opacity="0.45" fill="#1C1009">
          <ellipse cx="185" cy="222" rx="28" ry="26" />
          <rect x="172" y="186" width="26" height="14" rx="4" />
          <ellipse cx="265" cy="228" rx="22" ry="20" />
          <path d="M325 248 L334 196 L368 196 L376 248 Z" />
        </g>

        {/* Subtle Silhouettes on Right Shelf */}
        <g opacity="0.4" fill="#1C1009">
          <path d="M1010 248 L1022 204 L1056 204 L1068 248 Z" />
          <ellipse cx="1140" cy="224" rx="26" ry="24" />
          <rect x="1126" y="192" width="28" height="12" rx="3" />
        </g>
      </svg>

      {/* Volumetric Warm Cinematic Side Light Illuminating Center Stage */}
      <div
        className="absolute inset-0 animate-hearth-glow"
        style={{
          background:
            'radial-gradient(circle 480px at 50% 56%, rgba(234, 168, 76, 0.24) 0%, rgba(194, 114, 38, 0.08) 48%, transparent 78%)',
        }}
      />

      {/* Rich Carved Walnut Wooden Table Surface & Pedestal Base (Lower Center) */}
      <div className="absolute inset-x-0 bottom-0 h-[32vh] min-h-[200px] flex flex-col items-center justify-end">
        {/* Table Horizon Plane */}
        <div
          className="absolute inset-x-0 bottom-0 h-[55%]"
          style={{
            background:
              'linear-gradient(180deg, #321F12 0%, #24150B 45%, #160C06 100%)',
            borderTop: '1px solid rgba(217, 155, 86, 0.16)',
          }}
        />

        {/* Sculptural Carved Wooden Pedestal Centered Under the Jar */}
        <svg
          viewBox="0 0 420 130"
          className="relative z-10 w-[260px] sm:w-[310px] md:w-[350px] h-auto mb-[4vh] md:mb-[5.5vh]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pedestalTop" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3D2616" />
              <stop offset="30%" stopColor="#6E472B" />
              <stop offset="52%" stopColor="#855838" />
              <stop offset="76%" stopColor="#5C3A22" />
              <stop offset="100%" stopColor="#2F1C10" />
            </linearGradient>
            <linearGradient id="pedestalBody" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#24150B" />
              <stop offset="28%" stopColor="#4A2E1B" />
              <stop offset="55%" stopColor="#5C3A23" />
              <stop offset="85%" stopColor="#352012" />
              <stop offset="100%" stopColor="#1B0F08" />
            </linearGradient>
          </defs>

          {/* Pedestal Floor Shadow */}
          <ellipse cx="210" cy="116" rx="180" ry="12" fill="#000000" opacity="0.65" />

          {/* Lower Plinth Tier */}
          <path
            d="M44 92 L376 92 L388 112 Q210 122 32 112 Z"
            fill="url(#pedestalBody)"
            stroke="#784E30"
            strokeOpacity="0.28"
          />

          {/* Carved Pedestal Neck */}
          <path
            d="M68 48 L352 48 L368 92 Q210 100 52 92 Z"
            fill="url(#pedestalBody)"
          />

          {/* Decorative Traditional Chitrali Carved Groove */}
          <path
            d="M64 70 Q210 77 356 70"
            fill="none"
            stroke="#A17149"
            strokeWidth="1.2"
            opacity="0.35"
          />

          {/* Upper Pedestal Rim */}
          <path
            d="M42 26 L378 26 L372 48 Q210 56 48 48 Z"
            fill="url(#pedestalBody)"
            stroke="#9C6A42"
            strokeOpacity="0.35"
          />

          {/* Pedestal Top Surface Ellipse (Where Jar Settles) */}
          <ellipse
            cx="210"
            cy="26"
            rx="168"
            ry="17"
            fill="url(#pedestalTop)"
            stroke="#B68052"
            strokeOpacity="0.4"
            strokeWidth="1"
          />

          {/* Soft Warm Spotlight Pool on Pedestal Top */}
          <ellipse cx="210" cy="26" rx="115" ry="10" fill="#FDE68A" opacity="0.09" />
        </svg>
      </div>
    </div>
  );
};
