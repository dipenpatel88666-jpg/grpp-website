'use client'

export function SolarIllustration() {
  return (
    <svg
      viewBox="0 0 340 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-sm mx-auto animate-float"
      style={{ filter: 'drop-shadow(0 20px 40px rgba(46,125,50,0.1))' }}
    >
      {/* Sun */}
      <circle cx="170" cy="68" r="32" fill="#FFFDE7" stroke="#F9A825" strokeWidth="1.5" />

      {/* Rotating rays */}
      <g style={{ transformOrigin: '170px 68px', animation: 'spin 22s linear infinite' }}>
        {[0,45,90,135,180,225,270,315].map((deg, i) => (
          <line
            key={i}
            x1="170" y1="26" x2="170" y2="18"
            stroke="#F9A825" strokeWidth="2" strokeLinecap="round"
            style={{ transformOrigin: '170px 68px', transform: `rotate(${deg}deg)` }}
          />
        ))}
      </g>

      {/* Ground shadow */}
      <ellipse cx="170" cy="276" rx="118" ry="12" fill="#C8E6C9" opacity="0.45" />

      {/* Panel rows */}
      {/* Row back */}
      {[52,100,148,196,244].map((x, i) => (
        <g key={i}>
          <rect x={x} y="164" width="42" height="27" rx="2" fill={i===2?'#388E3C':'#2E7D32'} stroke="#1B5E20" strokeWidth="0.8" />
          <line x1={x} y1="177.5" x2={x+42} y2="177.5" stroke="#1B5E20" strokeWidth="0.5" />
          <line x1={x+21} y1="164" x2={x+21} y2="191" stroke="#1B5E20" strokeWidth="0.5" />
        </g>
      ))}
      {/* Row front */}
      {[68,118,168,218].map((x, i) => (
        <g key={i}>
          <rect x={x} y="130" width="38" height="24" rx="2" fill={i===1?'#388E3C':'#43A047'} stroke="#1B5E20" strokeWidth="0.8" />
          <line x1={x} y1="142" x2={x+38} y2="142" stroke="#1B5E20" strokeWidth="0.5" />
          <line x1={x+19} y1="130" x2={x+19} y2="154" stroke="#1B5E20" strokeWidth="0.5" />
        </g>
      ))}

      {/* Support poles */}
      {[73,123,173,223,273].map((x, i) => (
        <line key={i} x1={x} y1="191" x2={x} y2="265" stroke="#795548" strokeWidth="2.5" strokeLinecap="round" />
      ))}

      {/* Energy flow lines (animated dashes) */}
      <path
        d="M170 108 Q170 118 179 130"
        stroke="#66BB6A" strokeWidth="1.5" strokeDasharray="5 4" fill="none"
        style={{ animation: 'dashFlow 2s linear infinite' }}
      />
      <path
        d="M252 145 Q268 148 280 162"
        stroke="#66BB6A" strokeWidth="1.2" strokeDasharray="4 3" fill="none"
        style={{ animation: 'dashFlow 2.4s linear infinite .3s' }}
      />

      {/* Building */}
      <rect x="268" y="232" width="38" height="30" rx="3" fill="#F1F8E9" stroke="#C8E6C9" strokeWidth="1" />
      <rect x="274" y="238" width="10" height="12" rx="1" fill="#A5D6A7" />
      <rect x="288" y="238" width="10" height="12" rx="1" fill="#A5D6A7" />
      <rect x="281" y="250" width="10" height="12" fill="#C8E6C9" />

      {/* Wire to building */}
      <path
        d="M266 184 Q284 183 287 232"
        stroke="#F9A825" strokeWidth="1.5" strokeDasharray="4 3" fill="none"
        style={{ animation: 'dashFlow 2s linear infinite .6s' }}
      />

      {/* MW badge */}
      <rect x="108" y="92" width="64" height="24" rx="12" fill="#2E7D32" />
      <text x="140" y="108" textAnchor="middle" fontFamily="Syne,sans-serif" fontSize="11" fontWeight="700" fill="white">207 MW+</text>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes dashFlow { to { stroke-dashoffset: -18; } }
      `}</style>
    </svg>
  )
}
