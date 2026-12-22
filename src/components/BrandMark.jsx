import React from 'react';

export function BrandMark({ inverted = false, size = 'md' }) {
  const boxSize = size === 'sm' ? 'h-7 w-7 rounded-lg' : 'h-8 w-8 rounded-[9px]';
  const textSize = size === 'sm' ? 'text-[15px]' : 'text-[17px]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${boxSize} bg-[#F4D647] flex items-center justify-center shadow-[0_2px_8px_rgba(244,214,71,0.35)] ring-1 ring-[#161616]/10`}
        aria-hidden="true"
      >
        {/* Minimalist geometric AI spark/node emblem matching the original yellow icon */}
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-[#161616]" fill="none">
          <path
            d="M12 3.5L14.3 9.7L20.5 12L14.3 14.3L12 20.5L9.7 14.3L3.5 12L9.7 9.7L12 3.5Z"
            fill="currentColor"
          />
          <circle cx="18.2" cy="5.8" r="1.5" fill="currentColor" />
        </svg>
      </div>
      <span
        className={`font-display font-extrabold tracking-[-0.03em] leading-none ${textSize} ${
          inverted ? 'text-white' : 'text-[#161616]'
        }`}
      >
        geração
        <span
          className={`ml-1 inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-bold tracking-[0.04em] align-middle ${
            inverted
              ? 'bg-[#F4D647] text-[#161616]'
              : 'bg-[#161616] text-[#F4D647]'
          }`}
        >
          IA
        </span>
      </span>
    </div>
  );
}
