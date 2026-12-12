import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { AlbumSpread } from '../data/memoriesConfig';
import { ArchivalImage } from './ResolvedMedia';

interface PhotoAlbumBookProps {
  headline: string;
  subtitle: string;
  spreads: AlbumSpread[];
  onUploadSpreadPhoto: (spreadId: string, side: 'left' | 'right', file: File) => void;
}

export const PhotoAlbumBook: React.FC<PhotoAlbumBookProps> = ({
  headline,
  subtitle,
  spreads,
  onUploadSpreadPhoto,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const current = spreads[spreadIndex] || spreads[0];
  if (!current) return null;

  const goPrev = () => {
    if (spreadIndex === 0) return;
    setDirection(-1);
    setSpreadIndex((i) => Math.max(0, i - 1));
  };

  const goNext = () => {
    if (spreadIndex >= spreads.length - 1) return;
    setDirection(1);
    setSpreadIndex((i) => Math.min(spreads.length - 1, i + 1));
  };

  return (
    <section
      id="album"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#EFE8DC]/75 border-b border-[#756354]/12"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#756354] mb-3">
              Архивын боть
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#292724] leading-[1.12]">
              {headline}
            </h2>
            <p className="mt-2 text-sm text-[#756354]">{subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              disabled={spreadIndex === 0}
              aria-label="Өмнөх хуудас"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium bg-[#F8F5EF] text-[#292724] border border-[#756354]/20 disabled:opacity-40 hover:border-[#756354] transition-colors cursor-pointer disabled:cursor-not-allowed min-h-[42px]"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Өмнөх хуудас</span>
            </button>
            <span className="text-xs text-[#756354] tabular-nums px-2 whitespace-nowrap">
              {spreadIndex + 1} / {spreads.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              disabled={spreadIndex === spreads.length - 1}
              aria-label="Дараагийн хуудас"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium bg-[#292724] text-[#F8F5EF] disabled:opacity-40 hover:bg-[#3f3b36] transition-colors cursor-pointer disabled:cursor-not-allowed min-h-[42px]"
            >
              <span>Хуудас эргүүлэх</span>
              <ChevronRight className="w-4 h-4 text-[#C6A875]" />
            </button>
          </div>
        </div>

        {/* Two-Page Open Linen Photo Book with 3D Page Turn */}
        <div className="perspective-1600 relative">
          {/* Linen cover outer edge */}
          <div className="p-3 sm:p-5 bg-[#756354]/25 shadow-[0_32px_70px_-24px_rgba(41,39,36,0.38)]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0.4,
                        rotateY: direction > 0 ? 18 : -18,
                        scale: 0.985,
                      }
                }
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0.25,
                        rotateY: direction > 0 ? -18 : 18,
                        scale: 0.985,
                      }
                }
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-2 bg-[#FCF9F2] border border-[#756354]/20 relative"
              >
                {/* Center book gutter spine shadow */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-gradient-to-r from-transparent via-[#292724]/10 to-transparent z-10"
                />

                {/* Left Page */}
                <div className="p-7 sm:p-11 border-b lg:border-b-0 lg:border-r border-[#756354]/15 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#756354] mb-6">
                    <span>{current.chapterTitle}</span>
                    <span className="tabular-nums">{current.pageNumberLeft}</span>
                  </div>

                  <div className="p-3 bg-[#F4EEE2] border border-[#756354]/15">
                    <ArchivalImage
                      src={current.leftPhotoUrl}
                      alt={current.leftCaption}
                      plateLabel={current.leftDate}
                      placeholderTitle={current.chapterTitle}
                      placeholderSubtitle={current.leftCaption}
                      className="aspect-[4/3] w-full"
                      onQuickUpload={(file) => onUploadSpreadPhoto(current.id, 'left', file)}
                    />
                  </div>

                  <div className="mt-6">
                    <p className="text-xs text-[#756354] mb-1">{current.leftDate}</p>
                    <p className="font-serif italic text-xl text-[#292724] leading-relaxed">
                      {current.leftCaption}
                    </p>
                  </div>
                </div>

                {/* Right Page */}
                <div className="p-7 sm:p-11 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#756354] mb-6">
                    <span>Гэр бүлийн түүх</span>
                    <span className="tabular-nums">{current.pageNumberRight}</span>
                  </div>

                  <div className="p-3 bg-[#F4EEE2] border border-[#756354]/15">
                    <ArchivalImage
                      src={current.rightPhotoUrl}
                      alt={current.rightCaption}
                      plateLabel={current.rightDate}
                      placeholderTitle="Баруун хуудасны зураг"
                      placeholderSubtitle={current.rightCaption}
                      className="aspect-[4/3] w-full"
                      onQuickUpload={(file) => onUploadSpreadPhoto(current.id, 'right', file)}
                    />
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#756354]/12">
                    <p className="text-xs text-[#756354] mb-1">{current.rightDate}</p>
                    <p className="text-sm text-[#292724] leading-relaxed mb-3">
                      {current.rightCaption}
                    </p>
                    <p className="font-serif italic text-lg text-[#756354]">
                      “{current.marginNote}”
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
