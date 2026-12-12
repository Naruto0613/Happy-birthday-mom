import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, Plus, RefreshCw, Trash2, Check } from 'lucide-react';
import type { GalleryCollectionId, PhotoMemory } from '../data/memoriesConfig';
import { ArchivalImage, useResolvedMediaUrl, type RevealStyle } from './ResolvedMedia';

interface PhotoGallerySectionProps {
  collections: {
    id: GalleryCollectionId;
    number: string;
    title: string;
    subtitle: string;
  }[];
  photos: PhotoMemory[];
  onUploadPhotoToSlot: (photoId: string, file: File) => Promise<void> | void;
  onAddNewPhoto: (collectionId: GalleryCollectionId, file: File) => Promise<void> | void;
  onAddNewPhotos?: (collectionId: GalleryCollectionId, files: File[]) => Promise<void> | void;
  onDeletePhoto?: (photoId: string) => void;
}

const REVEAL_CYCLE: RevealStyle[] = ['circular-iris', 'paper-unfold', 'film-slide', 'ken-burns'];

const LightboxModal: React.FC<{
  photo: PhotoMemory | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onReplacePhoto: (photoId: string, file: File) => Promise<void> | void;
  onDeletePhoto?: (photoId: string) => void;
}> = ({ photo, onClose, onPrev, onNext, onReplacePhoto, onDeletePhoto }) => {
  const resolvedUrl = useResolvedMediaUrl(photo?.imageUrl);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#181614]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Гэрэл зураг хаах"
            className="absolute top-5 right-5 z-10 p-3 text-[#F8F5EF] border border-[#F8F5EF]/20 hover:border-[#C6A875] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Өмнөх гэрэл зураг"
            className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 p-3 text-[#F8F5EF] border border-[#F8F5EF]/20 hover:border-[#C6A875] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Дараагийн гэрэл зураг"
            className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 p-3 text-[#F8F5EF] border border-[#F8F5EF]/20 hover:border-[#C6A875] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center gap-6"
          >
            <div className="p-4 sm:p-6 bg-[#FCF9F2] border border-[#C6A875]/60 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.65)]">
              <div className="p-1.5 border border-[#C6A875]/45 bg-[#292724] overflow-hidden max-h-[76vh] flex items-center justify-center">
                {resolvedUrl ? (
                  <img
                    src={resolvedUrl}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[72vh] w-auto object-contain"
                  />
                ) : (
                  <div className="w-[70vw] max-w-xl h-[48vh] flex flex-col items-center justify-center p-10 text-center text-[#EFE8DC] bg-[#221F1C]">
                    <label className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#F8F5EF] text-[#292724] hover:bg-[#EFE8DC] transition-colors cursor-pointer">
                      <Plus className="w-3.5 h-3.5 text-[#756354]" />
                      <span>Зураг оруулах</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          e.target.value = '';
                          if (file) {
                            void onReplacePhoto(photo.id, file);
                          }
                        }}
                      />
                    </label>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onPrev}
                className="sm:hidden px-4 py-2 text-xs border border-[#F8F5EF]/25 text-[#F8F5EF]"
              >
                Өмнөх
              </button>

              <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#F8F5EF] text-[#292724] hover:bg-[#EFE8DC] transition-colors cursor-pointer">
                <RefreshCw className="w-3.5 h-3.5 text-[#756354]" />
                <span>{resolvedUrl ? 'Зураг солих' : 'Зураг оруулах'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (file) {
                      void onReplacePhoto(photo.id, file);
                    }
                  }}
                />
              </label>

              {onDeletePhoto && (
                <button
                  type="button"
                  onClick={() => {
                    onDeletePhoto(photo.id);
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs text-[#EFE8DC]/85 border border-[#F8F5EF]/25 hover:border-[#C6A875] hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Устгах</span>
                </button>
              )}

              <button
                type="button"
                onClick={onNext}
                className="sm:hidden px-4 py-2 text-xs border border-[#F8F5EF]/25 text-[#F8F5EF]"
              >
                Дараах
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const PhotoGallerySection: React.FC<PhotoGallerySectionProps> = ({
  photos,
  onUploadPhotoToSlot,
  onDeletePhoto,
}) => {
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  const filteredPhotos = photos;
  const lightboxIndex = filteredPhotos.findIndex((p) => p.id === lightboxPhotoId);
  const lightboxPhoto = lightboxIndex >= 0 ? filteredPhotos[lightboxIndex] : null;

  const showNotice = (message: string) => {
    setUploadNotice(message);
    window.setTimeout(() => {
      setUploadNotice((curr) => (curr === message ? null : curr));
    }, 3500);
  };

  const handleNavigate = (dir: -1 | 1) => {
    if (filteredPhotos.length === 0 || lightboxIndex < 0) return;
    const nextIdx = (lightboxIndex + dir + filteredPhotos.length) % filteredPhotos.length;
    setLightboxPhotoId(filteredPhotos[nextIdx].id);
  };

  const handleSlotUpload = async (photoId: string, file: File) => {
    try {
      await onUploadPhotoToSlot(photoId, file);
      showNotice('Гэрэл зураг амжилттай шинэчлэгдлээ.');
    } catch {
      showNotice('Зураг солиход алдаа гарлаа. Дахин оролдоно уу.');
    }
  };

  return (
    <section
      id="gallery"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#EFE8DC]/55 border-b border-[#756354]/12"
    >
      <div className="max-w-7xl mx-auto">
        {uploadNotice && (
          <p className="mb-6 inline-flex items-center gap-1.5 text-xs text-[#756354]">
            <Check className="w-3.5 h-3.5 text-[#9E473D]" />
            <span>{uploadNotice}</span>
          </p>
        )}

        {/* Masonry Editorial Grid — Pure photos in fancy frames, no captions */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {filteredPhotos.map((photo, idx) => {
            const aspectClass =
              photo.aspectRatio === 'portrait'
                ? 'aspect-[3/4]'
                : photo.aspectRatio === 'square'
                ? 'aspect-square'
                : 'aspect-[4/3]';

            const outerFrameClass =
              photo.frameStyle === 'polaroid'
                ? 'p-4 pb-8 bg-gradient-to-b from-[#FCF9F2] to-[#F3ECE0] border border-[#C6A875]/45 shadow-[0_22px_48px_-18px_rgba(41,39,36,0.28)]'
                : photo.frameStyle === 'film'
                ? 'p-4 bg-gradient-to-br from-[#2B2723] via-[#221F1C] to-[#1A1715] border border-[#C6A875]/55 shadow-[0_24px_54px_-18px_rgba(24,22,20,0.48)]'
                : 'p-4 sm:p-5 bg-gradient-to-br from-[#FCF9F2] via-[#F7F1E6] to-[#EFE8DC] border border-[#C6A875]/60 shadow-[0_20px_46px_-18px_rgba(41,39,36,0.26)]';

            const innerMatClass =
              photo.frameStyle === 'film'
                ? 'p-1.5 border border-[#C6A875]/40 bg-[#181614]'
                : 'p-1.5 border border-[#C6A875]/40 bg-[#F8F5EF] shadow-inner';

            return (
              <article
                key={photo.id}
                className={`relative break-inside-avoid group cursor-pointer transition-all duration-300 hover:-translate-y-1.5 ${outerFrameClass}`}
                onClick={() => setLightboxPhotoId(photo.id)}
              >
                {/* Delicate brass corner filigree */}
                <span className="pointer-events-none absolute top-1.5 left-1.5 w-3 h-3 border-t border-l border-[#C6A875]/75" aria-hidden="true" />
                <span className="pointer-events-none absolute top-1.5 right-1.5 w-3 h-3 border-t border-r border-[#C6A875]/75" aria-hidden="true" />
                <span className="pointer-events-none absolute bottom-1.5 left-1.5 w-3 h-3 border-b border-l border-[#C6A875]/75" aria-hidden="true" />
                <span className="pointer-events-none absolute bottom-1.5 right-1.5 w-3 h-3 border-b border-r border-[#C6A875]/75" aria-hidden="true" />

                <div className={`overflow-hidden ${innerMatClass}`}>
                  <div className="overflow-hidden">
                    <ArchivalImage
                      src={photo.imageUrl}
                      alt={photo.title}
                      plateLabel=""
                      placeholderTitle=""
                      placeholderSubtitle=""
                      revealStyle={REVEAL_CYCLE[idx % REVEAL_CYCLE.length]}
                      className={`${aspectClass} w-full`}
                      imgClassName="group-hover:scale-[1.03]"
                      onQuickUpload={(file) => void handleSlotUpload(photo.id, file)}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <LightboxModal
        photo={lightboxPhoto}
        onClose={() => setLightboxPhotoId(null)}
        onPrev={() => handleNavigate(-1)}
        onNext={() => handleNavigate(1)}
        onReplacePhoto={handleSlotUpload}
        onDeletePhoto={onDeletePhoto}
      />
    </section>
  );
};
