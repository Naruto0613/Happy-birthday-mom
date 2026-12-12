import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { useResolvedMediaUrl } from './ResolvedMedia';

interface OpeningHeroProps {
  kicker: string;
  headline: string;
  subheadline: string;
  ctaText: string;
  backgroundPhotoUrl: string;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onEnterMemories: () => void;
}

export const OpeningHero: React.FC<OpeningHeroProps> = ({
  kicker,
  headline,
  subheadline,
  ctaText,
  backgroundPhotoUrl,
  isMusicPlaying,
  onToggleMusic,
  onEnterMemories,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const resolvedPhoto = useResolvedMediaUrl(backgroundPhotoUrl);

  // Subtle magnetic pull on the primary CTA button
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 260, damping: 22 });
  const springY = useSpring(my, { stiffness: 260, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    mx.set(dx);
    my.set(dy);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="opening"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#1C1A17] text-[#F8F5EF]"
    >
      {/* Background photograph with slow golden-hour scale */}
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 1.07, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        {resolvedPhoto && (
          <img
            src={resolvedPhoto}
            alt="Гэр бүлийн хөрөг зураг"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[50%_22%]"
          />
        )}
        {/* Measured scrim & golden warmth for 4.5:1+ contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#181614]/65 via-[#181614]/55 to-[#181614]/85"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(198,168,117,0.18),transparent_62%)]"
          aria-hidden="true"
        />
      </motion.div>

      {/* Top quiet dedication row & ambient audio control */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pt-8 flex items-center justify-between gap-4">
        <span className="text-xs tracking-[0.22em] uppercase text-[#D8BE8F]">
          {kicker}
        </span>

        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isMusicPlaying ? 'Арын хөгжим зогсоох' : 'Арын хөгжим тоглуулах'}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs text-[#F8F5EF] border border-[#F8F5EF]/25 bg-[#181614]/45 backdrop-blur-sm hover:border-[#C6A875] transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
        >
          {isMusicPlaying ? (
            <Volume2 className="w-3.5 h-3.5 text-[#D8BE8F]" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-[#D8BE8F]/80" />
          )}
          <span>{isMusicPlaying ? 'Төгөлдөр хуур эгшиглэж байна' : 'Төгөлдөр хуурын ая асаах'}</span>
        </button>
      </div>

      {/* Center cinematic editorial headline */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 py-16 text-center my-auto">
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-[#F8F5EF] leading-[1.08] text-balance"
        >
          {headline}
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 font-serif italic text-2xl sm:text-3xl text-[#D8BE8F]"
        >
          {subheadline}
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12"
        >
          <motion.button
            ref={btnRef}
            type="button"
            style={{ x: springX, y: springY }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onEnterMemories}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[#F8F5EF] text-[#292724] text-sm font-medium tracking-wide hover:bg-[#EFE8DC] transition-colors cursor-pointer min-h-[48px] focus-visible:outline-2 focus-visible:outline-[#C6A875]"
          >
            <span>{ctaText}</span>
            <ArrowRight className="w-4 h-4 text-[#756354] transition-transform duration-200 group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom subtle scroll cue */}
      <div className="relative z-10 pb-8 text-center">
        <span className="text-[11px] tracking-[0.2em] uppercase text-[#EFE8DC]/65">
          Доош гүйлгэж эсвэл товчин дээр дарж эхлүүлнэ үү
        </span>
      </div>
    </section>
  );
};
