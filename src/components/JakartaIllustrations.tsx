import React from 'react';
import { JenisBencana, SceneKey } from '../types';

/**
 * Hero illustration: Jakarta skyline with Monas, rumah susun, bajaj, boat on Ciliwung river,
 * warm bakery clouds, and tiny confetti sprinkles.
 */
export const JakartaSkylineHero: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 360 156"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Warm sun / pastry halo */}
    <circle cx="292" cy="44" r="30" fill="#FEE08E" />
    <circle cx="292" cy="44" r="21" fill="#F57D44" fillOpacity="0.28" />

    {/* Soft clouds */}
    <path
      d="M42 42c0-7 6-12 13-12 2-6 8-10 15-10 9 0 16 7 16 15 5 1 9 5 9 10 0 6-5 10-11 10H52c-6 0-10-5-10-13Z"
      fill="#FFF8E0"
      fillOpacity="0.92"
    />
    <path
      d="M206 30c0-5 4-9 10-9 2-4 6-7 11-7 7 0 12 5 12 11 4 1 7 4 7 8 0 4-4 8-9 8h-22c-5 0-9-4-9-11Z"
      fill="#FFF8E0"
      fillOpacity="0.82"
    />

    {/* Cake sprinkle accents */}
    <rect x="34" y="20" width="9" height="3.5" rx="1.75" transform="rotate(-24 34 20)" fill="#B30008" />
    <rect x="130" y="18" width="8" height="3.5" rx="1.75" transform="rotate(18 130 18)" fill="#769F13" />
    <rect x="258" y="20" width="9" height="3.5" rx="1.75" transform="rotate(-15 258 20)" fill="#B30008" />
    <circle cx="176" cy="24" r="2.8" fill="#F57D44" />
    <circle cx="332" cy="64" r="2.8" fill="#C1D653" />

    {/* Rumah Susun left */}
    <rect x="22" y="64" width="52" height="58" rx="6" fill="#F57D44" />
    <rect x="26" y="60" width="44" height="6" rx="3" fill="#B30008" />
    {[0, 1, 2].map((row) =>
      [0, 1, 2].map((col) => (
        <rect
          key={`${row}-${col}`}
          x={30 + col * 13}
          y={72 + row * 14}
          width="8"
          height="9"
          rx="2"
          fill="#FFF8E0"
        />
      ))
    )}

    {/* Betawi house right with gigi balang roof trim */}
    <rect x="256" y="76" width="76" height="46" rx="5" fill="#FEE08E" stroke="#4A1A1F" strokeWidth="1.5" />
    <path d="M250 76l44-22 44 22H250Z" fill="#B30008" />
    {/* Gigi balang motif */}
    <path
      d="M255 76l5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 4-6"
      stroke="#4A1A1F"
      strokeWidth="1.5"
      fill="#FFF8E0"
    />
    <rect x="284" y="94" width="18" height="28" rx="4" fill="#F57D44" />
    <rect x="265" y="92" width="12" height="14" rx="2" fill="#FFF8E0" stroke="#4A1A1F" strokeWidth="1.2" />
    <rect x="311" y="92" width="12" height="14" rx="2" fill="#FFF8E0" stroke="#4A1A1F" strokeWidth="1.2" />

    {/* Mid-ground warm buildings */}
    <rect x="82" y="84" width="38" height="38" rx="5" fill="#FEE08E" />
    <rect x="90" y="92" width="8" height="8" rx="1.5" fill="#4A1A1F" fillOpacity="0.25" />
    <rect x="104" y="92" width="8" height="8" rx="1.5" fill="#4A1A1F" fillOpacity="0.25" />
    <rect x="208" y="82" width="40" height="40" rx="5" fill="#C1D653" />
    <rect x="216" y="91" width="9" height="11" rx="2" fill="#FFF8E0" />
    <rect x="231" y="91" width="9" height="11" rx="2" fill="#FFF8E0" />

    {/* MONAS silhouette center */}
    <path d="M161 36h10l3 60h-16l3-60Z" fill="#FFF8E0" stroke="#4A1A1F" strokeWidth="1.6" />
    {/* Monas flame */}
    <path
      d="M166 15c3.5 4.5 5 8 5 11.5a5 5 0 0 1-10 0c0-3.5 1.5-7 5-11.5Z"
      fill="#F57D44"
      stroke="#B30008"
      strokeWidth="1.2"
    />
    <rect x="155" y="34" width="22" height="5" rx="2" fill="#FEE08E" stroke="#4A1A1F" strokeWidth="1.3" />
    {/* Monas cup/base */}
    <path d="M144 95h44l-5 13h-34l-5-13Z" fill="#FEE08E" stroke="#4A1A1F" strokeWidth="1.5" />
    <rect x="136" y="108" width="60" height="14" rx="3" fill="#FFF8E0" stroke="#4A1A1F" strokeWidth="1.5" />

    {/* Ground & river strip */}
    <rect x="0" y="121" width="360" height="35" rx="12" fill="#769F13" fillOpacity="0.22" />
    {/* Ciliwung water wave */}
    <path
      d="M0 136c28-6 56 6 84 0s56-6 84 0 56 6 84 0 56-6 108 0v20H0v-20Z"
      fill="#C1D653"
      fillOpacity="0.45"
    />
    <path
      d="M8 142c24-4 48 4 72 0s48-4 72 0 48 4 72 0"
      stroke="#769F13"
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* Cute orange Bajaj on left */}
    <g transform="translate(86, 108)">
      <path d="M4 13c0-6 4-10 10-10h11l5 10v5H4v-5Z" fill="#F57D44" stroke="#4A1A1F" strokeWidth="1.4" />
      <rect x="13" y="5" width="9" height="6" rx="1.5" fill="#FFF8E0" />
      <circle cx="9" cy="19" r="4" fill="#4A1A1F" />
      <circle cx="9" cy="19" r="1.5" fill="#FEE08E" />
      <circle cx="25" cy="19" r="4" fill="#4A1A1F" />
      <circle cx="25" cy="19" r="1.5" fill="#FEE08E" />
    </g>

    {/* Little boat / perahu on river right */}
    <g transform="translate(216, 126)">
      <path d="M2 10h34l-5 8H7l-5-8Z" fill="#B30008" stroke="#4A1A1F" strokeWidth="1.3" />
      <circle cx="16" cy="6" r="3.5" fill="#FEE08E" stroke="#4A1A1F" strokeWidth="1.1" />
      <path d="M12 10c1-3 7-3 8 0" fill="#FFF8E0" />
    </g>
  </svg>
);

/**
 * Friendly little Ondel-ondel mascot with kembang kelapa crown.
 */
export const OndelMascot: React.FC<{
  size?: number;
  mood?: 'happy' | 'alert' | 'cheer';
  className?: string;
}> = ({ size = 56, mood = 'happy', className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Kembang kelapa */}
    <line x1="32" y1="16" x2="32" y2="5" stroke="#4A1A1F" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="27" y1="17" x2="19" y2="7" stroke="#4A1A1F" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="37" y1="17" x2="45" y2="7" stroke="#4A1A1F" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="23" y1="20" x2="13" y2="14" stroke="#4A1A1F" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="41" y1="20" x2="51" y2="14" stroke="#4A1A1F" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="32" cy="5" r="2.8" fill="#B30008" />
    <circle cx="19" cy="7" r="2.8" fill="#F57D44" />
    <circle cx="45" cy="7" r="2.8" fill="#C1D653" />
    <circle cx="13" cy="14" r="2.5" fill="#FEE08E" />
    <circle cx="51" cy="14" r="2.5" fill="#FEE08E" />

    {/* Crown band */}
    <rect x="19" y="15" width="26" height="6" rx="3" fill="#FEE08E" stroke="#4A1A1F" strokeWidth="1.5" />

    {/* Face */}
    <rect x="17" y="19" width="30" height="24" rx="13" fill="#FFF8E0" stroke="#4A1A1F" strokeWidth="1.6" />
    {/* Rosy cheeks */}
    <circle cx="22.5" cy="33" r="3" fill="#F57D44" fillOpacity="0.45" />
    <circle cx="41.5" cy="33" r="3" fill="#F57D44" fillOpacity="0.45" />
    {/* Eyes */}
    <circle cx="26" cy="29" r="2.1" fill="#4A1A1F" />
    <circle cx="38" cy="29" r="2.1" fill="#4A1A1F" />
    {/* Mouth */}
    {mood === 'alert' ? (
      <circle cx="32" cy="36" r="2.3" fill="#B30008" />
    ) : (
      <path
        d="M27.5 34.5c1.5 2.5 7.5 2.5 9 0"
        stroke="#B30008"
        strokeWidth="2"
        strokeLinecap="round"
      />
    )}

    {/* Betawi shirt / selendang */}
    <path
      d="M15 57c0-9 7-14 17-14s17 5 17 14H15Z"
      fill={mood === 'cheer' ? '#769F13' : '#B30008'}
      stroke="#4A1A1F"
      strokeWidth="1.6"
    />
    <path d="M26 43l6 10 6-10" fill="#FEE08E" stroke="#4A1A1F" strokeWidth="1.2" />
  </svg>
);

/**
 * Custom warm flat SVG icon for each disaster type.
 */
export const DisasterIconSvg: React.FC<{
  jenis: JenisBencana;
  size?: number;
  className?: string;
}> = ({ jenis, size = 40, className = '' }) => {
  switch (jenis) {
    case 'banjir':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect width="48" height="48" rx="16" fill="#FEE08E" fillOpacity="0.65" />
          {/* Little house */}
          <path d="M12 22l12-9 12 9v10H12V22Z" fill="#FFF8E0" stroke="#4A1A1F" strokeWidth="1.6" />
          <path d="M10 22l14-11 14 11" stroke="#B30008" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="21" y="23" width="6" height="7" rx="1" fill="#F57D44" />
          {/* Water waves */}
          <path d="M7 33c4-2.5 8 2.5 12 0s8 2.5 12 0 8 2.5 10 0" stroke="#4A1A1F" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9 38c4-2.5 8 2.5 12 0s8 2.5 12 0 6 2 8 0" stroke="#F57D44" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'rob':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect width="48" height="48" rx="16" fill="#C1D653" fillOpacity="0.35" />
          {/* Stilt house / dermaga */}
          <path d="M15 24V15l9-5 9 5v9H15Z" fill="#FFF8E0" stroke="#4A1A1F" strokeWidth="1.6" />
          <line x1="18" y1="24" x2="18" y2="33" stroke="#4A1A1F" strokeWidth="1.8" />
          <line x1="30" y1="24" x2="30" y2="33" stroke="#4A1A1F" strokeWidth="1.8" />
          {/* Sea swell */}
          <path d="M8 31c5-4 10 3 16 0s11 3 16 0" stroke="#769F13" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M8 37c5-3 10 3 16 0s11 3 16 0" stroke="#4A1A1F" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'kebakaran':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect width="48" height="48" rx="16" fill="#F57D44" fillOpacity="0.25" />
          <path
            d="M25 10c3 6 9 9 9 16a10 10 0 1 1-20 0c0-5 3-8 6-11 0 3 2 5 4 5-1-4 0-7 1-10Z"
            fill="#B30008"
            stroke="#4A1A1F"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M24 22c2 3 4 4.5 4 7.5a4.5 4.5 0 0 1-9 0c0-2.5 2-4.5 5-7.5Z"
            fill="#FEE08E"
          />
        </svg>
      );
    case 'pohon_tumbang':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect width="48" height="48" rx="16" fill="#C1D653" fillOpacity="0.4" />
          {/* Fallen trunk */}
          <path d="M12 34l19-11" stroke="#4A1A1F" strokeWidth="4" strokeLinecap="round" />
          <circle cx="31" cy="20" r="8" fill="#769F13" stroke="#4A1A1F" strokeWidth="1.5" />
          <circle cx="24" cy="18" r="5.5" fill="#C1D653" stroke="#4A1A1F" strokeWidth="1.4" />
          <path d="M9 36h30" stroke="#F57D44" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'longsor':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect width="48" height="48" rx="16" fill="#FEE08E" fillOpacity="0.55" />
          <path d="M9 36V16l12 3 8 11 10 6H9Z" fill="#F57D44" stroke="#4A1A1F" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="31" cy="21" r="2.5" fill="#4A1A1F" />
          <circle cx="36" cy="26" r="2" fill="#B30008" />
          <circle cx="26" cy="16" r="2" fill="#4A1A1F" />
        </svg>
      );
    case 'gempa':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect width="48" height="48" rx="16" fill="#B30008" fillOpacity="0.14" />
          <path d="M14 23l10-9 10 9v11H14V23Z" fill="#FFF8E0" stroke="#4A1A1F" strokeWidth="1.6" />
          <path d="M24 18l-2 5 4 3-3 6" stroke="#B30008" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 36h30" stroke="#4A1A1F" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
};

/**
 * Illustrated warm field scene for disaster bottom sheet & distribution documentation cards.
 */
export const FieldSceneIllustration: React.FC<{
  sceneKey: SceneKey;
  className?: string;
}> = ({ sceneKey, className = '' }) => {
  const paletteMap: Record<SceneKey, { sky: string; accent: string; badge: string }> = {
    ciliwung: { sky: '#FEE08E', accent: '#F57D44', badge: 'Posko Perahu RW 04' },
    bidara: { sky: '#FFF8E0', accent: '#C1D653', badge: 'Bantaran Bidara Cina' },
    muara: { sky: '#FEE08E', accent: '#769F13', badge: 'Dermaga Muara Baru' },
    tambora: { sky: '#FFE8D2', accent: '#B30008', badge: 'Balai Warga Tambora' },
    angke: { sky: '#FEE08E', accent: '#F57D44', badge: 'Dapur Umum Angke' },
    kebayoran: { sky: '#E9F2B8', accent: '#769F13', badge: 'Gotong Royong Melawai' },
    pramuka: { sky: '#FFF8E0', accent: '#F57D44', badge: 'Pulau Pramuka' },
    umum: { sky: '#FEE08E', accent: '#B30008', badge: 'Titik Bantuan Warga' },
  };
  const cfg = paletteMap[sceneKey] || paletteMap.umum;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#4A1A1F]/15 ${className}`}
      style={{ backgroundColor: cfg.sky }}
    >
      <svg viewBox="0 0 320 120" fill="none" className="w-full h-full block" aria-hidden="true">
        <circle cx="272" cy="28" r="18" fill={cfg.accent} fillOpacity="0.28" />
        <path
          d="M20 34c0-5 4-9 9-9 2-4 6-7 11-7 6 0 11 5 11 11 4 1 7 4 7 8 0 4-3 7-8 7H27c-4 0-7-3-7-10Z"
          fill="#FFF8E0"
        />
        {/* Houses / Rusun */}
        <rect x="28" y="46" width="56" height="44" rx="5" fill="#FFF8E0" stroke="#4A1A1F" strokeWidth="1.5" />
        <path d="M24 46l32-16 32 16H24Z" fill="#B30008" />
        <rect x="42" y="58" width="12" height="14" rx="2" fill="#FEE08E" stroke="#4A1A1F" strokeWidth="1.2" />
        <rect x="60" y="58" width="12" height="14" rx="2" fill="#FEE08E" stroke="#4A1A1F" strokeWidth="1.2" />

        {/* Posko tent / kitchen */}
        <path d="M126 90l18-32h58l18 32H126Z" fill={cfg.accent} stroke="#4A1A1F" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="155" y="68" width="36" height="22" rx="3" fill="#FFF8E0" />
        <path d="M167 60h12v5h-12z" fill="#FEE08E" />

        {/* Neighbors helping */}
        <circle cx="104" cy="70" r="6" fill="#FEE08E" stroke="#4A1A1F" strokeWidth="1.4" />
        <path d="M96 90c0-6 4-10 8-10s8 4 8 10H96Z" fill="#769F13" stroke="#4A1A1F" strokeWidth="1.4" />

        <circle cx="242" cy="68" r="6" fill="#FEE08E" stroke="#4A1A1F" strokeWidth="1.4" />
        <path d="M234 90c0-6 4-10 8-10s8 4 8 10H234Z" fill="#B30008" stroke="#4A1A1F" strokeWidth="1.4" />

        {/* Box of aid */}
        <rect x="256" y="75" width="20" height="15" rx="3" fill="#FEE08E" stroke="#4A1A1F" strokeWidth="1.4" />
        <path d="M266 75v15M256 82h20" stroke="#B30008" strokeWidth="1.4" />

        {/* Ground/water wave */}
        <path
          d="M0 90c26-4 52 4 78 0s52-4 78 0 52 4 78 0 52-4 86 0v30H0V90Z"
          fill={sceneKey === 'muara' || sceneKey === 'pramuka' || sceneKey === 'ciliwung' || sceneKey === 'bidara' ? '#C1D653' : '#769F13'}
          fillOpacity="0.38"
        />
        <path
          d="M12 103c24-3 48 3 72 0s48-3 72 0 48 3 72 0 48-3 72 0"
          stroke="#4A1A1F"
          strokeOpacity="0.3"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute bottom-2 left-2.5 text-[11px] font-semibold text-[#4A1A1F] bg-[#FFF8E0]/95 px-2.5 py-0.5 rounded-full border border-[#4A1A1F]/15">
        {cfg.badge}
      </span>
    </div>
  );
};

/**
 * Bakery sprinkle confetti burst in exact palette colors.
 */
export const SprinkleConfetti: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;
  const sprinkles = [
    { left: '8%', top: '12%', rot: '-25deg', color: '#B30008', delay: '0ms' },
    { left: '22%', top: '6%', rot: '32deg', color: '#F57D44', delay: '60ms' },
    { left: '38%', top: '16%', rot: '-14deg', color: '#769F13', delay: '120ms' },
    { left: '54%', top: '8%', rot: '45deg', color: '#FEE08E', delay: '40ms' },
    { left: '70%', top: '14%', rot: '-36deg', color: '#C1D653', delay: '90ms' },
    { left: '85%', top: '9%', rot: '22deg', color: '#B30008', delay: '140ms' },
    { left: '15%', top: '34%', rot: '50deg', color: '#C1D653', delay: '160ms' },
    { left: '82%', top: '32%', rot: '-40deg', color: '#F57D44', delay: '110ms' },
    { left: '46%', top: '28%', rot: '15deg', color: '#B30008', delay: '180ms' },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-20" aria-hidden="true">
      {sprinkles.map((s, idx) => (
        <span
          key={idx}
          className="absolute w-3.5 h-1.5 rounded-full animate-bounce"
          style={{
            left: s.left,
            top: s.top,
            backgroundColor: s.color,
            transform: `rotate(${s.rot})`,
            animationDelay: s.delay,
            animationDuration: '1.6s',
          }}
        />
      ))}
    </div>
  );
};
