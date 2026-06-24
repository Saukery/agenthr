'use client';

/**
 * Decorative constellation background for the hero section.
 * Renders scattered dots with subtle pulse animation and thin connecting lines.
 */
export function AgentConstellation() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <svg
        className="w-full h-full opacity-30"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Connecting lines */}
        <line x1="216" y1="80" x2="648" y2="160" stroke="#818cf8" strokeWidth="0.5" opacity="0.3" />
        <line x1="648" y1="160" x2="1080" y2="40" stroke="#818cf8" strokeWidth="0.5" opacity="0.2" />
        <line x1="1080" y1="40" x2="1224" y2="280" stroke="#22d3ee" strokeWidth="0.5" opacity="0.3" />
        <line x1="216" y1="80" x2="115" y2="440" stroke="#22d3ee" strokeWidth="0.5" opacity="0.15" />
        <line x1="115" y1="440" x2="432" y2="680" stroke="#818cf8" strokeWidth="0.5" opacity="0.2" />
        <line x1="648" y1="160" x2="864" y2="560" stroke="#818cf8" strokeWidth="0.5" opacity="0.15" />
        <line x1="864" y1="560" x2="432" y2="680" stroke="#22d3ee" strokeWidth="0.5" opacity="0.15" />

        {/* Stars with pulse animation */}
        <circle cx="216" cy="80" r="2.5" fill="#818cf8">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="648" cy="160" r="3" fill="#818cf8">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="4s" repeatCount="indefinite" begin="0.5s" />
        </circle>
        <circle cx="1080" cy="40" r="2" fill="#22d3ee">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="3.5s" repeatCount="indefinite" begin="1s" />
        </circle>
        <circle cx="1224" cy="280" r="2" fill="#818cf8">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="2.5s" repeatCount="indefinite" begin="1.5s" />
        </circle>
        <circle cx="115" cy="440" r="3" fill="#22d3ee">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="4s" repeatCount="indefinite" begin="2s" />
        </circle>
        <circle cx="864" cy="560" r="2" fill="#818cf8">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="3s" repeatCount="indefinite" begin="0.8s" />
        </circle>
        <circle cx="432" cy="680" r="2" fill="#22d3ee">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="3.5s" repeatCount="indefinite" begin="1.2s" />
        </circle>
      </svg>
    </div>
  );
}
