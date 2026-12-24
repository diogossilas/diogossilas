import React from 'react';

export type AmanoVectorVariant = 'audiovisual-ia' | 'arquitetura-cad';

export function getAmanoVectorVariant(
  courseId?: string
): AmanoVectorVariant | null {
  if (courseId === 'audiovisual-voz-musica-ia') return 'audiovisual-ia';
  if (courseId === 'arquitetura-desenho-tecnico-modelagem-3d') {
    return 'arquitetura-cad';
  }
  return null;
}

interface AmanoVectorCoverProps {
  variant: AmanoVectorVariant;
  className?: string;
}

/**
 * Ilustrações conceituais em SVG com técnica mista inspirada em Yoshitaka Amano
 * (paleta bordô #7F142B, azul real #1D4ED8, dourado #C9A227, marfim #F4F4F1 e obsidiana #0A0A0C)
 * para as duas trilhas além do limite de 6 imagens raster por requisição.
 */
export const AmanoVectorCover: React.FC<AmanoVectorCoverProps> = ({
  variant,
  className = '',
}) => {
  if (variant === 'audiovisual-ia') {
    return (
      <svg
        viewBox="0 0 600 800"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Ilustração conceitual de lira celestial, ondas sonoras douradas e anéis planetários"
        className={`w-full h-full block ${className}`}
      >
        <defs>
          <radialGradient id="amano-av-bg" cx="50%" cy="42%" r="72%">
            <stop offset="0%" stopColor="#1b2a6b" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#3f0b1a" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#07070a" />
          </radialGradient>
          <linearGradient id="amano-av-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#0f2568" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0a0a0c" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="amano-av-bordeaux" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#991b36" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#5c0d1e" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0a0a0c" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="amano-av-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5e29b" />
            <stop offset="45%" stopColor="#c9a227" />
            <stop offset="100%" stopColor="#7a5d10" />
          </linearGradient>
          <filter id="amano-av-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.75"
              numOctaves="3"
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.95  0 0 0 0 0.92  0 0 0 0 0.85  0 0 0 0.08 0"
              in="noise"
              result="tinted"
            />
            <feComposite in="tinted" in2="SourceGraphic" operator="atop" />
          </filter>
          <filter id="amano-av-wash">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>

        <rect width="600" height="800" fill="url(#amano-av-bg)" />

        {/* Manchas translúcidas de aquarela em azul real e bordô */}
        <path
          d="M-40 180 C120 40, 320 260, 560 90 C650 180, 620 420, 480 510 C320 600, 120 380, -30 560 Z"
          fill="url(#amano-av-blue)"
          filter="url(#amano-av-wash)"
        />
        <path
          d="M640 140 C480 280, 260 120, 80 340 C-20 470, 40 700, 220 790 C420 820, 620 640, 640 420 Z"
          fill="url(#amano-av-bordeaux)"
          filter="url(#amano-av-wash)"
        />

        {/* Halo solar e lua crescente em marfim e dourado */}
        <circle cx="300" cy="300" r="142" fill="#f4f4f1" opacity="0.06" />
        <circle
          cx="300"
          cy="300"
          r="116"
          fill="none"
          stroke="url(#amano-av-gold)"
          strokeWidth="1.4"
          opacity="0.7"
        />
        <path
          d="M275 186 A114 114 0 1 0 388 332 A92 92 0 1 1 275 186 Z"
          fill="#f4f4f1"
          opacity="0.88"
        />
        <path
          d="M275 186 A114 114 0 1 0 388 332"
          fill="none"
          stroke="url(#amano-av-gold)"
          strokeWidth="1.8"
        />

        {/* Anéis orbitais acústicos */}
        <g transform="rotate(-18 300 390)" fill="none">
          <ellipse cx="300" cy="390" rx="255" ry="74" stroke="url(#amano-av-gold)" strokeWidth="2.1" opacity="0.9" />
          <ellipse cx="300" cy="390" rx="228" ry="60" stroke="#f4f4f1" strokeWidth="0.9" opacity="0.55" />
          <ellipse cx="300" cy="390" rx="198" ry="46" stroke="#991b36" strokeWidth="2.4" opacity="0.75" />
          <ellipse cx="300" cy="390" rx="285" ry="96" stroke="#1d4ed8" strokeWidth="1.4" strokeDasharray="6 9" opacity="0.75" />
        </g>

        {/* Fitas de seda cósmicas representando ondas sonoras */}
        <path
          d="M-30 620 C90 480, 190 710, 310 520 C420 350, 500 540, 630 330"
          fill="none"
          stroke="#7f142b"
          strokeWidth="22"
          strokeLinecap="round"
          opacity="0.78"
        />
        <path
          d="M-30 620 C90 480, 190 710, 310 520 C420 350, 500 540, 630 330"
          fill="none"
          stroke="url(#amano-av-gold)"
          strokeWidth="1.8"
        />
        <path
          d="M-20 690 C130 560, 220 430, 350 560 C460 660, 530 470, 640 430"
          fill="none"
          stroke="#1d4ed8"
          strokeWidth="16"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M-20 690 C130 560, 220 430, 350 560 C460 660, 530 470, 640 430"
          fill="none"
          stroke="#f4f4f1"
          strokeWidth="1"
          opacity="0.7"
        />
        <path
          d="M-20 260 C110 380, 230 160, 360 280 C470 380, 540 220, 630 200"
          fill="none"
          stroke="url(#amano-av-gold)"
          strokeWidth="1.2"
          opacity="0.75"
        />

        {/* Lira celestial central em traço caligráfico dourado */}
        <g transform="translate(300 415)">
          <path
            d="M0 -185 L18 -148 L0 -122 L-18 -148 Z"
            fill="url(#amano-av-gold)"
          />
          <path
            d="M-78 -118 C-118 -30, -96 95, -24 148 L-34 195 L34 195 L24 148 C96 95, 118 -30, 78 -118 C52 -78, 38 -50, 54 10 C68 62, 36 108, 0 118 C-36 108, -68 62, -54 10 C-38 -50, -52 -78, -78 -118 Z"
            fill="#0a0a0c"
            fillOpacity="0.62"
            stroke="url(#amano-av-gold)"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M-78 -118 C-28 -96, 28 -96, 78 -118"
            fill="none"
            stroke="url(#amano-av-gold)"
            strokeWidth="4.2"
          />
          {/* Cordas harmônicas douradas e marfim */}
          {[-42, -28, -14, 0, 14, 28, 42].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1={-105}
              x2={x * 0.65}
              y2={122}
              stroke={idx % 2 === 0 ? '#f4f4f1' : '#c9a227'}
              strokeWidth={idx === 3 ? '1.8' : '1.1'}
              opacity={0.9}
            />
          ))}
          {/* Nós sonoros luminosos */}
          <circle cx="-28" cy="-22" r="5" fill="#f4f4f1" />
          <circle cx="0" cy="18" r="6.5" fill="url(#amano-av-gold)" />
          <circle cx="28" cy="-5" r="4.5" fill="#f4f4f1" />
          <circle cx="-14" cy="54" r="3.8" fill="#dfba46" />
          <circle cx="14" cy="-52" r="3.8" fill="#dfba46" />
        </g>

        {/* Planetas orbitais e estrelas delicadas */}
        <g>
          <circle cx="118" cy="212" r="24" fill="#7f142b" stroke="url(#amano-av-gold)" strokeWidth="1.5" />
          <ellipse cx="118" cy="212" rx="44" ry="10" transform="rotate(-22 118 212)" fill="none" stroke="url(#amano-av-gold)" strokeWidth="1.4" />
          <circle cx="496" cy="575" r="34" fill="#1d4ed8" stroke="#f4f4f1" strokeWidth="1.2" opacity="0.92" />
          <path d="M472 552 A34 34 0 0 1 520 598" fill="none" stroke="url(#amano-av-gold)" strokeWidth="1.8" />
          <circle cx="486" cy="188" r="9" fill="#f4f4f1" />
          <circle cx="136" cy="588" r="11" fill="url(#amano-av-gold)" />
        </g>

        {[
          [82, 96], [190, 74], [430, 88], [526, 136], [72, 390], [540, 290],
          [94, 712], [240, 738], [412, 692], [534, 728], [360, 128], [218, 146],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`} fill={i % 2 === 0 ? '#f5e29b' : '#f4f4f1'}>
            <path d="M0 -8 L1.8 -1.8 L8 0 L1.8 1.8 L0 8 L-1.8 1.8 L-8 0 L-1.8 -1.8 Z" opacity={0.85} />
          </g>
        ))}

        <rect width="600" height="800" fill="transparent" filter="url(#amano-av-grain)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 600 800"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Ilustração conceitual de observatório celestial, poliedros dourados e traços técnicos orbitais"
      className={`w-full h-full block ${className}`}
    >
      <defs>
        <radialGradient id="amano-cad-bg" cx="50%" cy="38%" r="76%">
          <stop offset="0%" stopColor="#163078" stopOpacity="0.95" />
          <stop offset="52%" stopColor="#460a1c" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#07070a" />
        </radialGradient>
        <linearGradient id="amano-cad-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5e29b" />
          <stop offset="50%" stopColor="#c9a227" />
          <stop offset="100%" stopColor="#7a5d10" />
        </linearGradient>
        <filter id="amano-cad-wash">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <filter id="amano-cad-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves="3"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.96  0 0 0 0 0.93  0 0 0 0 0.85  0 0 0 0.08 0"
            in="noise"
            result="tinted"
          />
          <feComposite in="tinted" in2="SourceGraphic" operator="atop" />
        </filter>
      </defs>

      <rect width="600" height="800" fill="url(#amano-cad-bg)" />

      {/* Aquarelas cósmicas bordô e azul real */}
      <ellipse cx="140" cy="240" rx="220" ry="260" fill="#1d4ed8" opacity="0.52" filter="url(#amano-cad-wash)" />
      <ellipse cx="470" cy="540" rx="240" ry="290" fill="#7f142b" opacity="0.62" filter="url(#amano-cad-wash)" />

      {/* Malha de projeção ortográfica / prancha técnica celestial */}
      <g stroke="#c9a227" strokeWidth="0.8" opacity="0.32" fill="none">
        <line x1="300" y1="0" x2="300" y2="800" />
        <line x1="0" y1="395" x2="600" y2="395" />
        <circle cx="300" cy="395" r="248" />
        <circle cx="300" cy="395" r="196" strokeDasharray="5 7" />
        <circle cx="300" cy="395" r="144" />
        <line x1="70" y1="165" x2="530" y2="625" strokeDasharray="4 8" />
        <line x1="530" y1="165" x2="70" y2="625" strokeDasharray="4 8" />
      </g>

      {/* Planeta anelado ao fundo */}
      <g transform="translate(300 205)">
        <circle r="76" fill="#0d1b4a" stroke="url(#amano-cad-gold)" strokeWidth="2" />
        <path d="M-45 -58 A76 76 0 0 1 62 42" fill="#7f142b" opacity="0.55" />
        <ellipse rx="158" ry="28" transform="rotate(-14)" fill="none" stroke="url(#amano-cad-gold)" strokeWidth="2.2" />
        <ellipse rx="134" ry="21" transform="rotate(-14)" fill="none" stroke="#f4f4f1" strokeWidth="0.9" opacity="0.7" />
      </g>

      {/* Fitas de seda cósmicas estilo Amano */}
      <path
        d="M-30 560 C110 470, 210 640, 340 500 C450 380, 520 520, 640 360"
        fill="none"
        stroke="#7f142b"
        strokeWidth="18"
        opacity="0.72"
      />
      <path
        d="M-30 560 C110 470, 210 640, 340 500 C450 380, 520 520, 640 360"
        fill="none"
        stroke="url(#amano-cad-gold)"
        strokeWidth="1.5"
      />

      {/* Observatório arquitetônico suspenso em perspectiva isométrica */}
      <g transform="translate(300 445)">
        {/* Pedestal flutuante */}
        <polygon points="0,195 -126,118 0,48 126,118" fill="#0a0a0c" fillOpacity="0.8" stroke="url(#amano-cad-gold)" strokeWidth="2.2" />
        <polygon points="0,235 -92,155 0,195 92,155" fill="#1d4ed8" fillOpacity="0.45" stroke="url(#amano-cad-gold)" strokeWidth="1.4" />
        {/* Colunas delgadas e cúpula dourada */}
        <path d="M-76 112 L-76 18 M-36 132 L-36 -8 M36 132 L36 -8 M76 112 L76 18" stroke="#f4f4f1" strokeWidth="1.8" opacity="0.88" />
        <path d="M-86 18 Q0 -116 86 18 Z" fill="#7f142b" fillOpacity="0.58" stroke="url(#amano-cad-gold)" strokeWidth="2.6" />
        <path d="M-48 18 Q0 -110 48 18" fill="none" stroke="url(#amano-cad-gold)" strokeWidth="1.5" />
        <path d="M0 -50 L0 -128" stroke="url(#amano-cad-gold)" strokeWidth="2" />
        <circle cx="0" cy="-136" r="9" fill="#f4f4f1" stroke="url(#amano-cad-gold)" strokeWidth="1.8" />
        {/* Portal arquitetônico central */}
        <path d="M-26 118 L-26 38 Q0 4 26 38 L26 118 Z" fill="#0a0a0c" stroke="url(#amano-cad-gold)" strokeWidth="2" />
        {/* Poliedro 3D flutuando no centro */}
        <g transform="translate(0 -6)">
          <polygon points="0,-58 46,-18 28,42 -28,42 -46,-18" fill="#1d4ed8" fillOpacity="0.28" stroke="#f4f4f1" strokeWidth="1.6" />
          <line x1="0" y1="-58" x2="0" y2="62" stroke="url(#amano-cad-gold)" strokeWidth="1.3" />
          <line x1="-46" y1="-18" x2="46" y2="-18" stroke="url(#amano-cad-gold)" strokeWidth="1.2" />
          <polygon points="0,62 46,-18 0,-28 -46,-18" fill="none" stroke="url(#amano-cad-gold)" strokeWidth="1.4" />
        </g>
      </g>

      {/* Compasso e arcos de desenho técnico */}
      <g fill="none" stroke="#f4f4f1" strokeWidth="1" opacity="0.55">
        <path d="M90 660 L300 545 L510 660" />
        <circle cx="118" cy="145" r="14" stroke="url(#amano-cad-gold)" strokeWidth="1.6" />
        <circle cx="492" cy="645" r="18" fill="#f4f4f1" fillOpacity="0.12" stroke="url(#amano-cad-gold)" strokeWidth="1.6" />
      </g>

      {[
        [76, 84], [202, 68], [442, 92], [534, 154], [74, 410], [532, 310],
        [98, 728], [268, 742], [430, 710], [524, 744],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} fill={i % 2 === 0 ? '#f5e29b' : '#f4f4f1'}>
          <path d="M0 -8 L1.8 -1.8 L8 0 L1.8 1.8 L0 8 L-1.8 1.8 L-8 0 L-1.8 -1.8 Z" opacity="0.88" />
        </g>
      ))}

      <rect width="600" height="800" fill="transparent" filter="url(#amano-cad-grain)" />
    </svg>
  );
};
