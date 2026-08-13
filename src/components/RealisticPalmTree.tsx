interface RealisticPalmTreeProps {
  width?: number;
  height?: number;
  trunkColor?: string;
  leafColor1?: string;
  leafColor2?: string;
  leafColor3?: string;
  opacity?: number;
  flipX?: boolean;
}

export default function RealisticPalmTree({
  width = 240,
  height = 420,
  trunkColor = '#5c3a1e',
  leafColor1 = '#134724',
  leafColor2 = '#1e6b3c',
  leafColor3 = '#2d9150',
  opacity = 1,
  flipX = false,
}: RealisticPalmTreeProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 350"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        opacity,
        transform: flipX ? 'scaleX(-1)' : 'none',
        filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.5))',
      }}
    >
      <defs>
        {/* Trunk Gradient */}
        <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3d2410" />
          <stop offset="50%" stopColor={trunkColor} />
          <stop offset="100%" stopColor="#291609" />
        </linearGradient>

        {/* Leaf Gradients */}
        <linearGradient id="leafGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={leafColor3} />
          <stop offset="60%" stopColor={leafColor2} />
          <stop offset="100%" stopColor={leafColor1} />
        </linearGradient>

        <linearGradient id="leafGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3db868" />
          <stop offset="50%" stopColor={leafColor3} />
          <stop offset="100%" stopColor={leafColor1} />
        </linearGradient>

        <linearGradient id="sunHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffd700" stopOpacity="0.4" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>

      {/* Realistic Curved Trunk */}
      <path
        d="M75 350 C82 280 72 200 68 140 C65 80 78 40 85 25"
        stroke="url(#trunkGrad)"
        strokeWidth="16"
        strokeLinecap="round"
        fill="none"
      />
      {/* Bark Ring Texture Lines */}
      <path
        d="M62 310 L84 315 M64 270 L82 274 M63 230 L79 233 M61 190 L75 192 M60 150 L73 152 M60 110 L72 112 M64 70 L75 72 M72 40 L81 41"
        stroke="#241307"
        strokeWidth="2.5"
        opacity="0.75"
      />

      {/* Coconut Clusters */}
      <g>
        <circle cx="76" cy="30" r="7" fill="#683d19" stroke="#241307" strokeWidth="1.5" />
        <circle cx="88" cy="28" r="6" fill="#4d2c12" stroke="#241307" strokeWidth="1.5" />
        <circle cx="82" cy="36" r="6.5" fill="#593415" stroke="#241307" strokeWidth="1.5" />
        <circle cx="94" cy="34" r="5" fill="#3d220c" stroke="#241307" strokeWidth="1.5" />
      </g>

      {/* Realistic Layered Palm Fronds */}

      {/* Frond 1: Top Left */}
      <g>
        <path
          d="M85 25 C45 -20 -15 -10 -55 25 C0 25 50 30 85 25 Z"
          fill="url(#leafGrad1)"
          stroke="#0b2b16"
          strokeWidth="1.5"
        />
        {/* Leaf Center Stem */}
        <path d="M85 25 C45 -20 -15 -10 -55 25" stroke="#71d492" strokeWidth="1.5" fill="none" />
        {/* Leaflets */}
        <path
          d="M60 10 L45 25 M40 -2 L20 18 M20 -8 0 10 M-5 -5 -25 10 M-25 0 -45 15"
          stroke="#0b2b16"
          strokeWidth="1"
          opacity="0.6"
        />
      </g>

      {/* Frond 2: Lower Left */}
      <g>
        <path
          d="M85 25 C35 15 -25 50 -45 105 C-5 70 45 45 85 25 Z"
          fill="url(#leafGrad2)"
          stroke="#0b2b16"
          strokeWidth="1.5"
        />
        <path d="M85 25 C35 15 -25 50 -45 105" stroke="#71d492" strokeWidth="1.5" fill="none" />
        <path
          d="M65 24 L45 45 M45 32 L20 58 M25 42 -5 72 M5 56 -25 88"
          stroke="#0b2b16"
          strokeWidth="1"
          opacity="0.6"
        />
      </g>

      {/* Frond 3: Bottom Left Drooping */}
      <g>
        <path
          d="M85 25 C55 55 15 110 5 160 C30 115 65 70 85 25 Z"
          fill="url(#leafGrad1)"
          stroke="#0b2b16"
          strokeWidth="1.5"
        />
        <path d="M85 25 C55 55 15 110 5 160" stroke="#71d492" strokeWidth="1.5" fill="none" />
      </g>

      {/* Frond 4: Top Center High */}
      <g>
        <path
          d="M85 25 C85 -55 35 -65 5 -55 C40 -25 68 -10 85 25 Z"
          fill="url(#leafGrad2)"
          stroke="#0b2b16"
          strokeWidth="1.5"
        />
        <path d="M85 25 C85 -55 35 -65 5 -55" stroke="#8ce0aa" strokeWidth="1.5" fill="none" />
      </g>

      {/* Frond 5: Top Right */}
      <g>
        <path
          d="M85 25 C135 -35 185 -20 225 15 C175 20 125 25 85 25 Z"
          fill="url(#leafGrad1)"
          stroke="#0b2b16"
          strokeWidth="1.5"
        />
        <path d="M85 25 C135 -35 185 -20 225 15" stroke="#71d492" strokeWidth="1.5" fill="none" />
      </g>

      {/* Frond 6: Middle Right */}
      <g>
        <path
          d="M85 25 C145 10 195 45 220 95 C175 65 130 45 85 25 Z"
          fill="url(#leafGrad2)"
          stroke="#0b2b16"
          strokeWidth="1.5"
        />
        <path d="M85 25 C145 10 195 45 220 95" stroke="#71d492" strokeWidth="1.5" fill="none" />
      </g>

      {/* Frond 7: Bottom Right Drooping */}
      <g>
        <path
          d="M85 25 C125 60 165 110 175 165 C145 120 115 75 85 25 Z"
          fill="url(#leafGrad1)"
          stroke="#0b2b16"
          strokeWidth="1.5"
        />
        <path d="M85 25 C125 60 165 110 175 165" stroke="#71d492" strokeWidth="1.5" fill="none" />
      </g>

      {/* Golden Sun Highlight Overlay on Top Fronds */}
      <path
        d="M85 25 C45 -20 -15 -10 -55 25 Q15 -35 85 25 Z"
        fill="url(#sunHighlight)"
      />
    </svg>
  );
}
