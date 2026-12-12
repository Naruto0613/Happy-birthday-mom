import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { ArchivalImage, useResolvedMediaUrl } from './ResolvedMedia';

interface FinalSurpriseSectionProps {
  bloomImageUrl: string;
  familyPhotoUrl?: string;
  leadQuote: string;
  birthdayLine: string;
  signature: string;
  oneMoreThingLabel: string;
  hiddenMessageTitle: string;
  hiddenMessageBody: string;
  onUploadFamilyPhoto: (file: File) => void;
}

const STARS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${((i * 37) % 94) + 3}%`,
  top: `${((i * 53) % 88) + 6}%`,
  size: (i % 3) + 2,
  delay: (i % 7) * 0.45,
  duration: 3 + (i % 4),
}));

export const FinalSurpriseSection: React.FC<FinalSurpriseSectionProps> = ({
  bloomImageUrl,
  familyPhotoUrl,
  leadQuote,
  birthdayLine,
  signature,
  oneMoreThingLabel,
  hiddenMessageTitle,
  hiddenMessageBody,
  onUploadFamilyPhoto,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const resolvedBloom = useResolvedMediaUrl(bloomImageUrl);
  const [showOneMore, setShowOneMore] = useState(false);

  return (
    <section
      id="surprise"
      className="relative overflow-hidden bg-[#151311] text-[#F8F5EF]"
    >
      {/* Part 1: The Flower Bloom Transition */}
      <div className="relative py-28 md:py-36 px-6 md:px-12 border-b border-[#F8F5EF]/10 overflow-hidden">
        {/* Subtle blooming gardenia backdrop */}
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0.25 }}
          whileInView={{ scale: 1, opacity: 0.42 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          {resolvedBloom && (
            <img
              src={resolvedBloom}
              alt="Cream gardenia blooming in warm golden light"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#151311]/75 via-[#151311]/55 to-[#151311]" />
        </motion.div>

        {/* Botanical SVG Petals Opening Smoothly */}
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div
            initial={prefersReducedMotion ? false : { scale: 0.72, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-24 h-24 mx-auto mb-8 flex items-center justify-center"
            aria-hidden="true"
          >
            <svg viewBox="0 0 120 120" className="w-full h-full text-[#D8BE8F]">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                <motion.ellipse
                  key={angle}
                  cx="60"
                  cy="34"
                  rx="11"
                  ry="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                  transform={`rotate(${angle} 60 60)`}
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: i * 0.08 }}
                />
              ))}
              <circle cx="60" cy="60" r="6" fill="#C6A875" fillOpacity="0.85" />
            </svg>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="text-xs tracking-[0.22em] uppercase text-[#D8BE8F] mb-4"
          >
            Цэцэг мэт дэлгэрсэн амьдрал
          </motion.p>
          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="font-serif italic text-3xl sm:text-5xl text-[#F8F5EF] leading-tight text-balance"
          >
            Бидний хүрсэн бүх сайхан зүйл таны халамжаас эхэлсэн.
          </motion.h2>
        </div>
      </div>

      {/* Part 2: The Final Surprise */}
      <div className="relative py-28 md:py-40 px-6 md:px-12 overflow-hidden">
        {/* Gentle Floating Golden Stars */}
        {!prefersReducedMotion && (
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {STARS.map((star) => (
              <motion.span
                key={star.id}
                style={{
                  left: star.left,
                  top: star.top,
                  width: star.size,
                  height: star.size,
                }}
                animate={{ opacity: [0.15, 0.75, 0.15], y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: star.duration,
                  delay: star.delay,
                  ease: 'easeInOut',
                }}
                className="absolute rounded-full bg-[#D8BE8F]"
              />
            ))}
          </div>
        )}

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Emerging Family Photograph Frame */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl mx-auto mb-14 p-3 sm:p-4 bg-[#221F1C] border border-[#C6A875]/35 shadow-[0_32px_90px_-24px_rgba(198,168,117,0.22)]"
          >
            <ArchivalImage
              src={familyPhotoUrl}
              alt="Бидний гэр бүлийн зураг"
              plateLabel="Төгсгөлийн нандин зураг"
              placeholderTitle="Гэр бүлийн хөрөг зураг"
              placeholderSubtitle="«Өөрчлөх» хэсгээс хамгийн хайртай гэр бүлийн зургаа энд оруулаарай"
              revealStyle="circular-iris"
              className="aspect-[16/10] w-full"
              onQuickUpload={onUploadFamilyPhoto}
            />
          </motion.div>

          {/* Line-by-line Emotional Reveal */}
          <motion.blockquote
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F8F5EF] leading-[1.15] text-balance"
          >
            “{leadQuote}”
          </motion.blockquote>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-8 font-serif italic text-2xl sm:text-4xl text-[#D8BE8F]"
          >
            {birthdayLine}
          </motion.p>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="mt-8 font-serif italic text-2xl text-[#EFE8DC]/85"
          >
            — {signature}
          </motion.p>

          {/* "One more thing..." Final Hidden Personal Message */}
          <div className="mt-14">
            <button
              type="button"
              onClick={() => setShowOneMore((v) => !v)}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#C6A875]/60 text-[#F8F5EF] text-sm font-medium hover:bg-[#C6A875] hover:text-[#151311] transition-colors cursor-pointer min-h-[46px]"
            >
              <Sparkles className="w-4 h-4" />
              <span>{oneMoreThingLabel}</span>
            </button>

            <AnimatePresence>
              {showOneMore && (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-10 max-w-xl mx-auto p-8 sm:p-10 bg-[#FCF9F2] text-[#292724] border border-[#C6A875] text-left shadow-2xl"
                >
                  <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#756354] mb-3">
                    <Heart className="w-3.5 h-3.5 text-[#9E473D] fill-[#9E473D]" />
                    <span>Эцсийн зурвас</span>
                  </div>
                  <h3 className="font-serif text-3xl text-[#292724] mb-4">
                    {hiddenMessageTitle}
                  </h3>
                  <p className="font-serif text-xl leading-relaxed text-[#292724]/90">
                    {hiddenMessageBody}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
