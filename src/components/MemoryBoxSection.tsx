import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Sparkles, X, Image as ImageIcon, FileText, Film } from 'lucide-react';
import type { MemoryBoxItem } from '../data/memoriesConfig';
import { ArchivalImage, useResolvedMediaUrl } from './ResolvedMedia';

interface MemoryBoxSectionProps {
  headline: string;
  description: string;
  boxImageUrl: string;
  items: MemoryBoxItem[];
  onUploadBoxItemPhoto: (itemId: string, file: File) => void;
}

const KeepsakeDetailModal: React.FC<{
  item: MemoryBoxItem | null;
  onClose: () => void;
  onUploadPhoto: (id: string, file: File) => void;
}> = ({ item, onClose, onUploadPhoto }) => {
  const resolvedVideo = useResolvedMediaUrl(item?.videoUrl);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#181614]/88 backdrop-blur-sm flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full bg-[#FCF9F2] border border-[#C6A875]/45 p-7 sm:p-10 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Дурсгал хаах"
              className="absolute top-5 right-5 p-2 text-[#756354] hover:text-[#292724] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#756354] mb-3">
              <span>{item.label}</span>
              <span aria-hidden="true">·</span>
              <span>{item.year}</span>
            </div>

            <h3 className="font-serif text-3xl text-[#292724] leading-snug mb-5">
              {item.title}
            </h3>

            {item.type === 'video' && resolvedVideo ? (
              <video
                src={resolvedVideo}
                controls
                className="w-full aspect-video bg-black mb-5"
              />
            ) : (item.imageUrl || item.type === 'photo') ? (
              <div className="mb-5 p-2 bg-[#EFE8DC] border border-[#756354]/15">
                <ArchivalImage
                  src={item.imageUrl}
                  alt={item.title}
                  plateLabel={item.label}
                  placeholderTitle={item.title}
                  placeholderSubtitle="Дурсгалын зураг оруулах"
                  className="aspect-[4/3] w-full"
                  onQuickUpload={(file) => onUploadPhoto(item.id, file)}
                />
              </div>
            ) : null}

            <p className="font-serif text-xl leading-relaxed text-[#292724]/90">
              {item.story}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MemoryBoxSection: React.FC<MemoryBoxSectionProps> = ({
  headline,
  description,
  boxImageUrl,
  items,
  onUploadBoxItemPhoto,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const resolvedBoxImg = useResolvedMediaUrl(boxImageUrl);

  const selectedItem = items.find((it) => it.id === selectedItemId) || null;

  return (
    <section
      id="keepsake-box"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#23201D] text-[#F8F5EF] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left copy + Interactive 3D Walnut Box */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D8BE8F] mb-3">
              Үе дамжсан архив
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#F8F5EF] leading-[1.12]">
              {headline}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#EFE8DC]/80 leading-relaxed max-w-lg mx-auto lg:mx-0">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C6A875] text-[#181614] text-xs font-semibold tracking-wide hover:bg-[#D8BE8F] transition-colors cursor-pointer min-h-[44px]"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isOpen ? 'Хайрцгийг хаах' : 'Дурсамжийн хайрцгийг нээх'}</span>
              </button>
              <span className="text-xs text-[#EFE8DC]/60">
                {isOpen ? 'Аль ч дурсгалыг дарж дэлгэрэнгүй үзнэ үү' : 'Хайрцаг дээр дарж тагийг нь нээнэ үү'}
              </span>
            </div>
          </div>

          {/* Right 3D Interactive Walnut Chest */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Хушган хайрцгийг хаах' : 'Хушган хайрцгийг нээх'}
              className="relative w-full max-w-md perspective-1200 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#C6A875]"
            >
              {/* Warm golden light beam radiating when open */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{
                  opacity: isOpen ? 0.95 : 0,
                  scale: isOpen ? 1 : 0.7,
                }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute -top-14 inset-x-6 h-44 bg-[radial-gradient(ellipse_at_bottom,rgba(216,190,143,0.48),transparent_72%)] blur-xl"
              />

              {/* Box visual container with hinged 3D lid */}
              <div className="relative bg-[#342A23] border border-[#C6A875]/35 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.75)] overflow-hidden">
                {/* 3D Animated Lid Overlay */}
                <motion.div
                  initial={false}
                  animate={
                    prefersReducedMotion
                      ? { opacity: isOpen ? 0.35 : 1 }
                      : {
                          rotateX: isOpen ? 68 : 0,
                          y: isOpen ? -18 : 0,
                          opacity: isOpen ? 0.28 : 1,
                        }
                  }
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'top center' }}
                  className="relative aspect-[4/3] w-full overflow-hidden"
                >
                  {resolvedBoxImg && (
                    <img
                      src={resolvedBoxImg}
                      alt="Хушган модон дурсамжийн хайрцаг"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181614]/65 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 right-4 text-center text-xs tracking-[0.18em] uppercase text-[#F8F5EF]">
                    {isOpen ? 'Түгжээ нээгдлээ' : 'Дарж хушган тагийг нээнэ үү'}
                  </span>
                </motion.div>

                {/* Interior golden glow lining visible when lid opens */}
                <motion.div
                  initial={false}
                  animate={{ opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 bg-gradient-to-t from-[#2B221B] via-[#463628]/80 to-[#C6A875]/25"
                >
                  <p className="font-serif italic text-2xl text-[#F8F5EF] text-center">
                    «Дотор нь нандигнан хадгалсан эрдэнэс.»
                  </p>
                </motion.div>
              </div>
            </button>
          </div>
        </div>

        {/* Emerging Keepsake Cards when opened */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-14 pt-12 border-t border-[#F8F5EF]/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {items.map((item, idx) => {
                const Icon =
                  item.type === 'photo'
                    ? ImageIcon
                    : item.type === 'video'
                    ? Film
                    : FileText;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    onClick={() => setSelectedItemId(item.id)}
                    className="text-left p-6 bg-[#FCF9F2] text-[#292724] border border-[#C6A875]/40 hover:-translate-y-1 transition-transform duration-200 cursor-pointer flex flex-col justify-between min-h-[200px]"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#756354] mb-3">
                        <span>{item.label}</span>
                        <Icon className="w-3.5 h-3.5 text-[#C6A875]" />
                      </div>
                      <h3 className="font-serif text-2xl text-[#292724] leading-snug mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#756354] line-clamp-3 leading-relaxed">
                        {item.story}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#756354]/15 flex items-center justify-between text-xs text-[#756354]">
                      <span>{item.year}</span>
                      <span className="font-medium text-[#292724]">Үзэх →</span>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <KeepsakeDetailModal
        item={selectedItem}
        onClose={() => setSelectedItemId(null)}
        onUploadPhoto={onUploadBoxItemPhoto}
      />
    </section>
  );
};
