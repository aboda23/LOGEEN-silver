import React from 'react';
import { CUSTOMIZER_OPTIONS } from '../data/products';

export default function NecklacePreview({
  text = 'Sara',
  styleId = 'classic-script',
  chainId = 'fine-cable',
  finishId = 'polished-silver',
  lengthId = '45cm',
  theme = 'light',
  compact = false,
}) {
  const styleObj =
    CUSTOMIZER_OPTIONS.styles.find((s) => s.id === styleId) || CUSTOMIZER_OPTIONS.styles[0];
  const chainObj =
    CUSTOMIZER_OPTIONS.chains.find((c) => c.id === chainId) || CUSTOMIZER_OPTIONS.chains[0];
  const finishObj =
    CUSTOMIZER_OPTIONS.finishes.find((f) => f.id === finishId) || CUSTOMIZER_OPTIONS.finishes[0];

  const displayText = text.trim() || 'Sara';
  const isBar = styleObj.type === 'bar';

  // Chain drape depth varies subtly by selected necklace length
  const drapeY = lengthId === '40cm' ? 46 : lengthId === '50cm' ? 62 : 54;

  // Dynamic font sizing so longer names/quotes still look sculpted and centered
  const len = displayText.length;
  const scriptSize = compact
    ? len > 10
      ? 'text-[34px]'
      : len > 7
      ? 'text-[42px]'
      : 'text-[52px]'
    : len > 12
    ? 'text-[42px] md:text-[52px]'
    : len > 8
    ? 'text-[54px] md:text-[66px]'
    : 'text-[66px] md:text-[82px]';

  const serifSize = compact
    ? len > 10
      ? 'text-[20px]'
      : 'text-[28px]'
    : len > 10
    ? 'text-[26px] md:text-[32px]'
    : 'text-[36px] md:text-[46px]';

  const isLight = theme === 'light';

  return (
    <div
      className={`relative w-full overflow-hidden flex items-center justify-center select-none ${
        compact ? 'h-44' : 'h-72 sm:h-88 md:h-[420px]'
      } ${
        isLight
          ? 'bg-gradient-to-b from-[#EBE7E1] via-[#E4DFD8] to-[#DAD4CC]'
          : 'bg-gradient-to-b from-[#131316] via-[#0E0E10] to-[#080809]'
      }`}
    >
      {/* Subtle Studio Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 68%)'
            : 'radial-gradient(circle at 50% 45%, rgba(220,214,206,0.10) 0%, rgba(0,0,0,0) 68%)',
        }}
      />

      {/* Draped Metallic Silver Chain SVG */}
      <svg
        viewBox="0 0 400 220"
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <linearGradient id={`chainGrad-${finishId}-${theme}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={finishObj.chainColor} stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor={finishObj.chainColor} stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Left chain strand */}
        <path
          d={`M 95 -8 Q 118 ${drapeY * 1.15} 145 ${drapeY + 62}`}
          fill="none"
          stroke={`url(#chainGrad-${finishId}-${theme})`}
          strokeWidth={chainId === 'venetian-box' ? '2.2' : '1.7'}
          strokeDasharray={chainObj.strokeDasharray}
          strokeLinecap="round"
        />
        {/* Right chain strand */}
        <path
          d={`M 305 -8 Q 282 ${drapeY * 1.15} 255 ${drapeY + 62}`}
          fill="none"
          stroke={`url(#chainGrad-${finishId}-${theme})`}
          strokeWidth={chainId === 'venetian-box' ? '2.2' : '1.7'}
          strokeDasharray={chainObj.strokeDasharray}
          strokeLinecap="round"
        />

        {/* Jump rings */}
        <circle
          cx="145"
          cy={drapeY + 63}
          r="3.6"
          fill="none"
          stroke={finishObj.chainColor}
          strokeWidth="1.5"
        />
        <circle
          cx="255"
          cy={drapeY + 63}
          r="3.6"
          fill="none"
          stroke={finishObj.chainColor}
          strokeWidth="1.5"
        />
      </svg>

      {/* Live Sculpted Pendant */}
      <div
        className="relative z-10 flex items-center justify-center px-6"
        style={{ marginTop: compact ? '28px' : '46px' }}
      >
        {isBar ? (
          <div
            className={`px-6 sm:px-9 py-2.5 sm:py-3.5 shadow-xl border border-white/40 transition-all duration-300 ${
              compact ? 'min-w-[170px]' : 'min-w-[230px] sm:min-w-[290px]'
            } text-center`}
            style={{ background: finishObj.barBg }}
          >
            <span
              className={`font-cinzel uppercase tracking-[0.22em] font-medium text-[#181716]/85 ${
                compact ? 'text-[10px]' : 'text-xs sm:text-sm'
              }`}
            >
              {displayText}
            </span>
          </div>
        ) : (
          <span
            className={`${styleObj.fontClass} ${
              styleObj.type === 'serif' ? `${serifSize} tracking-[0.14em]` : scriptSize
            } ${finishObj.textClass} leading-none px-2 transition-all duration-300`}
          >
            {displayText}
          </span>
        )}
      </div>

      {/* Subtle Hallmark Tag */}
      {!compact && (
        <div
          className={`absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase ${
            isLight ? 'text-[#6A655E]' : 'text-[#8C8780]'
          }`}
        >
          <span>925 Sterling Silver</span>
          <span>{finishObj.name}</span>
        </div>
      )}
    </div>
  );
}
