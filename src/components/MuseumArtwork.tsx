import React, { useState } from 'react';
import { Landmark, Compass, BookOpen, Camera } from 'lucide-react';
import { publicAssetUrl } from '../utils/publicAssetUrl';

interface HeritageMediaProps {
  src?: string;
  alt: string;
  title: string;
  subtitle?: string;
  category?: string;
  aspectClass?: string;
  className?: string;
  imageCrop?: 'center' | 'left' | 'right' | 'top' | 'bottom';
}

const CROP_CLASSES: Record<NonNullable<HeritageMediaProps['imageCrop']>, string> = {
  center: 'object-center',
  left: 'object-left scale-[1.12] origin-left',
  right: 'object-right scale-[1.12] origin-right',
  top: 'object-top scale-[1.12] origin-top',
  bottom: 'object-bottom scale-[1.12] origin-bottom',
};

/**
 * Zero-Broken-Image media container:
 * Renders authentic photography with fallback to an intentional Karnataka architectural SVG specimen plate
 * if an image URL is omitted or fails to load.
 */
export const HeritageMedia: React.FC<HeritageMediaProps> = ({
  src,
  alt,
  title,
  subtitle,
  category = 'Heritage Record',
  aspectClass = 'aspect-[4/3]',
  className = '',
  imageCrop = 'center',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative overflow-hidden bg-[#EBE6DF] dark:bg-[#192821] border border-stone-300/80 dark:border-[#2a3f35] flex flex-col justify-between p-5 select-none ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        {/* Subtle Coastal Karnataka stepped gable architectural pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.09] dark:opacity-[0.14] text-[#143628] dark:text-[#d9c9b0]"
          viewBox="0 0 400 300"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path d="M40 240 L200 70 L360 240 Z" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M85 240 L200 115 L315 240 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="120" y1="240" x2="120" y2="170" stroke="currentColor" strokeWidth="2" />
          <line x1="200" y1="240" x2="200" y2="135" stroke="currentColor" strokeWidth="2" />
          <line x1="280" y1="240" x2="280" y2="170" stroke="currentColor" strokeWidth="2" />
          <line x1="20" y1="242" x2="380" y2="242" stroke="currentColor" strokeWidth="2" />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-xs text-stone-600 dark:text-stone-300 font-mono-tabular">
          <span>{category}</span>
          {category.includes('Archive') ? <Camera className="w-4 h-4 opacity-70" /> : <Landmark className="w-4 h-4 opacity-70" />}
        </div>

        <div className="relative z-10 my-auto pt-3">
          <p className="font-display text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#ECE7DC] leading-snug">
            {title}
          </p>
          {subtitle && (
            <p className="mt-1.5 text-xs text-stone-600 dark:text-stone-400 line-clamp-2">{subtitle}</p>
          )}
        </div>

        <div className="relative z-10 flex items-center gap-2 text-[11px] text-stone-500 dark:text-stone-400">
          <Compass className="w-3.5 h-3.5" />
          <span>Moodbidri & Mangaluru Archival Plate</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-stone-200 dark:bg-[#192821] ${aspectClass} ${className}`}>
      <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
        <img
          src={publicAssetUrl(src)}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${CROP_CLASSES[imageCrop]}`}
        />
      </div>
    </div>
  );
};

export const MuseumSealMark: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="2" width="32" height="32" rx="4" stroke="currentColor" strokeWidth="1.5" />
    <path d="M7 25L18 10L29 25" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M12 25L18 16L24 25" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
    <line x1="6" y1="28" x2="30" y2="28" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const ArchivalPlaceholderBadge: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-center gap-2 text-xs text-[#9A3412] dark:text-[#D97757]">
    <BookOpen className="w-3.5 h-3.5 shrink-0" />
    <span>{label}</span>
  </div>
);
