import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Play, X } from 'lucide-react';
import type { TimelineEntry } from '../data/memoriesConfig';
import { ArchivalImage, useResolvedMediaUrl } from './ResolvedMedia';

interface TimelineSectionProps {
  headline: string;
  subheadline: string;
  entries: TimelineEntry[];
  onUploadTimelinePhoto: (id: string, file: File) => void;
}

const TimelineVideoBadge: React.FC<{ videoUrl: string }> = ({ videoUrl }) => {
  const resolved = useResolvedMediaUrl(videoUrl);
  const [open, setOpen] = useState(false);

  if (!resolved) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#292724] text-[#F8F5EF] hover:bg-[#3f3b36] transition-colors cursor-pointer"
      >
        <Play className="w-3.5 h-3.5 text-[#C6A875] fill-[#C6A875]" />
        <span>Бүлгийн бичлэг үзэх</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-[#181614]/95 flex items-center justify-center p-6"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Видео хаах"
            className="absolute top-6 right-6 p-3 text-[#F8F5EF] border border-[#F8F5EF]/20"
          >
            <X className="w-5 h-5" />
          </button>
          <video
            src={resolved}
            controls
            autoPlay
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full max-h-[80vh] bg-black"
          />
        </div>
      )}
    </>
  );
};

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  headline,
  subheadline,
  entries,
  onUploadTimelinePhoto,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 80%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="timeline"
      className="py-24 md:py-36 px-6 md:px-12 bg-[#F8F5EF] paper-grain border-b border-[#756354]/12"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <p className="text-xs tracking-[0.2em] uppercase text-[#756354] mb-3">
            Бидний түүхийн он дараалал
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#292724] leading-[1.15] text-balance">
            {headline}
          </h2>
          <p className="mt-4 font-serif italic text-xl text-[#756354]">
            {subheadline}
          </p>
        </div>

        <div ref={containerRef} className="relative">
          {/* Vertical track */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-[#756354]/20"
          />
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
              className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-[#C6A875]"
            />
          )}

          <div className="space-y-16 md:space-y-24">
            {entries.map((entry, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.article
                  key={entry.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
                >
                  {/* Center timeline brass node */}
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#F8F5EF] border-2 border-[#C6A875] z-10"
                  />

                  {/* Photo column */}
                  <div
                    className={`md:col-span-5 ${
                      isEven ? 'md:col-start-1' : 'md:col-start-8 md:order-2'
                    }`}
                  >
                    <div className="p-3 bg-[#EFE8DC] border border-[#756354]/15">
                      <ArchivalImage
                        src={entry.imageUrl}
                        alt={entry.title}
                        plateLabel={entry.plateNumber}
                        placeholderTitle={entry.title}
                        placeholderSubtitle={entry.year}
                        revealStyle={isEven ? 'film-slide' : 'circular-iris'}
                        className="aspect-[4/3] w-full"
                        onQuickUpload={(file) => onUploadTimelinePhoto(entry.id, file)}
                      />
                    </div>
                  </div>

                  {/* Story column */}
                  <div
                    className={`md:col-span-5 ${
                      isEven
                        ? 'md:col-start-8 text-left'
                        : 'md:col-start-1 md:order-1 md:text-right'
                    }`}
                  >
                    <p className="text-xs tracking-[0.16em] uppercase text-[#756354] mb-2">
                      {entry.year}
                    </p>
                    <h3 className="font-serif text-3xl text-[#292724] leading-snug mb-3">
                      {entry.title}
                    </h3>
                    <p className="font-serif italic text-xl text-[#756354] mb-4">
                      “{entry.caption}”
                    </p>
                    <p className="text-sm leading-relaxed text-[#292724]/85">
                      {entry.story}
                    </p>

                    {entry.videoUrl && <TimelineVideoBadge videoUrl={entry.videoUrl} />}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
