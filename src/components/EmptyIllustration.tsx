import React from "react";

interface EmptyIllustrationProps {
  width?: number;
}

const EmptyIllustration: React.FC<EmptyIllustrationProps> = ({ width = 280 }) => {
  return (
    <svg
      width={width}
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Folder back */}
      <rect x="170" y="100" width="180" height="140" rx="8" fill="#c7d2fe" />
      <rect x="170" y="86" width="80" height="24" rx="6" fill="#a5b4fc" />

      {/* Folder front */}
      <rect x="155" y="115" width="185" height="130" rx="8" fill="#818cf8" />

      {/* Question mark on folder */}
      <text
        x="247"
        y="200"
        fontSize="60"
        fontWeight="bold"
        fill="white"
        opacity="0.5"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        ?
      </text>

      {/* Magnifying glass circle */}
      <circle cx="225" cy="155" r="38" fill="#6366f1" />
      <circle cx="225" cy="155" r="30" fill="white" opacity="0.15" />
      <circle cx="225" cy="155" r="22" fill="white" opacity="0.9" />
      <line
        x1="242"
        y1="172"
        x2="260"
        y2="192"
        stroke="#6366f1"
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* Person body */}
      {/* Head */}
      <circle cx="148" cy="140" r="22" fill="#fbbf24" />
      {/* Hair */}
      <ellipse cx="148" cy="122" rx="20" ry="10" fill="#92400e" />
      {/* Body torso */}
      <rect x="125" y="162" width="46" height="55" rx="10" fill="#fca5a5" />
      {/* Arm left */}
      <rect
        x="100"
        y="168"
        width="30"
        height="14"
        rx="7"
        fill="#fca5a5"
        transform="rotate(-20 100 168)"
      />
      {/* Arm right reaching */}
      <rect
        x="167"
        y="158"
        width="40"
        height="14"
        rx="7"
        fill="#fca5a5"
        transform="rotate(-10 167 158)"
      />
      {/* Legs */}
      <rect x="130" y="215" width="16" height="50" rx="8" fill="#93c5fd" />
      <rect x="150" y="215" width="16" height="50" rx="8" fill="#93c5fd" />
      {/* Shoes */}
      <rect x="122" y="258" width="24" height="12" rx="6" fill="#fbbf24" />
      <rect x="148" y="258" width="24" height="12" rx="6" fill="#fbbf24" />

      {/* Question marks floating */}
      <text x="130" y="115" fontSize="22" fill="#818cf8" fontFamily="sans-serif">
        ?
      </text>
      <text x="155" y="95" fontSize="18" fill="#a5b4fc" fontFamily="sans-serif">
        ?
      </text>
    </svg>
  );
};

export default EmptyIllustration;
