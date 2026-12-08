import React from 'react';
import canvasBackdropImg from '../assets/images/canvas_backdrop_art_1794553221179.jpg';

export const PlayfulBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden -z-10"
      style={{
        background:
          'linear-gradient(135deg, #dbeafe 0%, #ccfbf1 32%, #fef3c7 68%, #ede9fe 100%)',
      }}
    >
      <img
        src={canvasBackdropImg}
        alt=""
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover opacity-30 mix-blend-multiply"
      />

      {/* Supportive playful illustrated shapes around the margins */}
      <svg
        viewBox="0 0 120 120"
        className="hidden md:block absolute top-24 left-4 w-20 h-20 opacity-85"
      >
        <circle cx="60" cy="60" r="46" fill="#FDE047" opacity="0.55" />
        <path
          d="M60 20 L68 46 L95 46 L73 62 L81 88 L60 72 L39 88 L47 62 L25 46 L52 46 Z"
          fill="#F59E0B"
        />
      </svg>

      <svg
        viewBox="0 0 140 120"
        className="hidden md:block absolute top-32 right-5 w-24 h-20 opacity-85"
      >
        <rect x="14" y="18" width="96" height="62" rx="20" fill="#38BDF8" />
        <polygon points="34,78 54,78 30,104" fill="#38BDF8" />
        <circle cx="46" cy="49" r="7" fill="#FFFFFF" />
        <circle cx="66" cy="49" r="7" fill="#FFFFFF" />
        <circle cx="86" cy="49" r="7" fill="#FFFFFF" />
      </svg>

      <svg
        viewBox="0 0 120 120"
        className="hidden lg:block absolute top-1/2 left-3 w-20 h-20 opacity-80"
      >
        <path
          d="M60 98 C34 78 16 60 16 40 C16 25 28 16 41 16 C50 16 56 21 60 28 C64 21 70 16 79 16 C92 16 104 25 104 40 C104 60 86 78 60 98 Z"
          fill="#FB7185"
        />
        <circle cx="42" cy="36" r="6" fill="#FECDD3" />
      </svg>

      <svg
        viewBox="0 0 120 120"
        className="hidden lg:block absolute top-2/3 right-4 w-22 h-22 opacity-80"
      >
        <polygon points="18,68 104,24 72,96 54,68" fill="#2DD4BF" />
        <polygon points="54,68 104,24 66,76" fill="#0F766E" />
      </svg>

      <svg
        viewBox="0 0 120 120"
        className="hidden md:block absolute bottom-20 left-8 w-20 h-20 opacity-80"
      >
        <circle cx="60" cy="60" r="38" fill="#A78BFA" opacity="0.45" />
        <rect x="38" y="38" width="44" height="44" rx="12" fill="#7C3AED" transform="rotate(15 60 60)" />
        <circle cx="60" cy="60" r="10" fill="#FDE047" />
      </svg>
    </div>
  );
};
