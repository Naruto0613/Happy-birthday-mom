import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Maximize2, RotateCw, X } from 'lucide-react';
import type { PolaroidMemory } from '../data/memoriesConfig';
import { ArchivalImage, useResolvedMediaUrl } from './ResolvedMedia';

interface PolaroidTableProps {
  polaroids: PolaroidMemory[];
  onUploadPolaroidPhoto: (id: string, file: File) => void;
}

const PolaroidLightbox: React.FC<{
  item: PolaroidMemory | null;
  onClose: () => void;
}> = ({ item, onClose }) => {
  const resolved = useResolvedMediaUrl(item?.imageUrl);
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#181614]/92 backdrop-blur-md flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Зураг хаах"
            className="absolute top-6 right-6 p-3 text-[#F8F5EF] border border-[#F8F5EF]/20 hover:border-[#C6A875]"
          >
            <X className="w-5 h-5" />
          </button>

          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full bg-[#FCF9F2] p-5 sm:p-7 shadow-2xl"
          >
            <div className="aspect-[4/3] w-full bg-[#EFE8DC] overflow-hidden">
              {resolved ? (
                <img
                  src={resolved}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center text-[#756354]">
                  <p className="font-serif italic text-xl">
                    «Өөрчлөх» хэсгээс Полароид зургаа нэмнэ үү
                  </p>
                </div>
              )}
            </div>
            <div className="pt-5">
              <div className="flex items-center justify-between text-xs text-[#756354]">
                <span>{item.title}</span>
                <span>{item.date}</span>
              </div>
              <p className="mt-2 font-serif italic text-2xl text-[#292724] leading-snug">
                “{item.handwrittenNote}”
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const PolaroidTable: React.FC<PolaroidTableProps> = ({
  polaroids,
  onUploadPolaroidPhoto,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [lightboxItem, setLightboxItem] = useState<PolaroidMemory | null>(null);

  const handleCardClick = (item: PolaroidMemory) => {
    const isAlreadyFlipped = Boolean(flippedIds[item.id]);
    if (!isAlreadyFlipped) {
      setFlippedIds((prev) => ({ ...prev, [item.id]: true }));
    } else {
      setLightboxItem(item);
    }
  };

  return (
    <section
      id="polaroids"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#F8F5EF] paper-grain border-b border-[#756354]/12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs tracking-[0.2em] uppercase text-[#756354] mb-3">
            Нандин дурсгал зурагнууд
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#292724] leading-[1.12] text-balance">
            Зургийн ард бичигдсэн дулаан үгс.
          </h2>
          <p className="mt-3 text-sm text-[#756354]">
            Аль ч зураг дээр нэг удаа дарж ар талын тэмдэглэлийг уншина уу. Дахин дарвал томруулж харах боломжтой.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 items-start py-4">
          {polaroids.map((item, idx) => {
            const isFlipped = Boolean(flippedIds[item.id]);
            return (
              <motion.div
                key={item.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 26, rotate: item.rotation * 1.5 }
                }
                whileInView={{ opacity: 1, y: 0, rotate: item.rotation }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -8, scale: 1.03, rotate: 0, transition: { duration: 0.2 } }
                }
                transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="perspective-1200"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => handleCardClick(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardClick(item);
                    }
                  }}
                  aria-label={`${item.title} — эргүүлэх эсвэл томруулах`}
                  className="relative w-full aspect-[4/5] preserve-3d cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A875]"
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full h-full preserve-3d"
                  >
                    {/* Front side */}
                    <div className="absolute inset-0 backface-hidden bg-[#FCF9F2] p-4 pb-7 border border-[#756354]/15 shadow-[0_18px_38px_-18px_rgba(41,39,36,0.28)] flex flex-col">
                      <div className="flex-1 overflow-hidden">
                        <ArchivalImage
                          src={item.imageUrl}
                          alt={item.title}
                          plateLabel={item.date}
                          placeholderTitle={item.title}
                          placeholderSubtitle="Дарж эргүүлээд дурсамжийг уншина уу"
                          className="w-full h-full"
                          onQuickUpload={(file) => onUploadPolaroidPhoto(item.id, file)}
                        />
                      </div>
                      <div className="pt-4 flex items-center justify-between gap-2">
                        <span className="font-serif italic text-xl text-[#292724] truncate">
                          {item.title}
                        </span>
                        <span className="text-[11px] text-[#756354] whitespace-nowrap">
                          {item.date}
                        </span>
                      </div>
                    </div>

                    {/* Back side — handwritten memory */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#F3ECE0] p-6 border border-[#756354]/20 shadow-[0_18px_38px_-18px_rgba(41,39,36,0.28)] flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[11px] tracking-[0.15em] uppercase text-[#756354]">
                        <span>{item.date}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFlippedIds((prev) => ({ ...prev, [item.id]: false }));
                          }}
                          className="inline-flex items-center gap-1 hover:text-[#292724] cursor-pointer"
                          aria-label="Зураг руу буцаах"
                        >
                          <RotateCw className="w-3 h-3" />
                          <span>Эргүүлэх</span>
                        </button>
                      </div>

                      <p className="font-serif italic text-2xl leading-relaxed text-[#292724]">
                        “{item.handwrittenNote}”
                      </p>

                      <div className="pt-4 border-t border-[#756354]/15 flex items-center justify-between text-xs text-[#756354]">
                        <span>{item.title}</span>
                        <span className="inline-flex items-center gap-1 text-[#292724] font-medium">
                          <Maximize2 className="w-3.5 h-3.5 text-[#C6A875]" />
                          <span>Томруулах</span>
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <PolaroidLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </section>
  );
};
