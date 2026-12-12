import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ImagePlus, RefreshCw } from 'lucide-react';
import { getCachedMediaUrlSync, loadMediaObjectUrl } from '../utils/mediaStore';

export function useResolvedMediaUrl(rawUrl?: string): string | null {
  const [resolved, setResolved] = useState<string | null>(() =>
    getCachedMediaUrlSync(rawUrl)
  );

  useEffect(() => {
    let active = true;

    if (!rawUrl) {
      setResolved(null);
      return;
    }

    const syncCached = getCachedMediaUrlSync(rawUrl);
    if (syncCached) {
      setResolved(syncCached);
      return;
    }

    loadMediaObjectUrl(rawUrl).then((url) => {
      if (active) {
        setResolved(url);
      }
    });

    return () => {
      active = false;
    };
  }, [rawUrl]);

  return resolved;
}

export type RevealStyle = 'circular-iris' | 'paper-unfold' | 'film-slide' | 'ken-burns';

interface ArchivalImageProps {
  src?: string;
  alt: string;
  plateLabel?: string;
  placeholderTitle?: string;
  placeholderSubtitle?: string;
  className?: string;
  imgClassName?: string;
  revealStyle?: RevealStyle;
  onQuickUpload?: (file: File) => void;
}

export const ArchivalImage: React.FC<ArchivalImageProps> = ({
  src,
  alt,
  plateLabel = 'Архив хавтас',
  placeholderTitle = 'Таны гэрэл зураг энд орно',
  placeholderSubtitle = 'Доорх товчоор зургаа шууд оруулна уу',
  className = '',
  imgClassName = '',
  revealStyle = 'paper-unfold',
  onQuickUpload,
}) => {
  const resolvedUrl = useResolvedMediaUrl(src);
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setHasError(false);
    // If browser already decoded the image synchronously (e.g. blob/data URL), mark loaded immediately
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [resolvedUrl]);

  const showImage = Boolean(resolvedUrl) && !hasError;

  const getMotionProps = () => {
    if (prefersReducedMotion) return {};
    switch (revealStyle) {
      case 'circular-iris':
        return {
          initial: { opacity: 0.4, scale: 1.03 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true, amount: 0.05 },
          transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const },
        };
      case 'film-slide':
        return {
          initial: { opacity: 0.4, y: 16, scale: 0.99 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: { once: true, amount: 0.05 },
          transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
        };
      case 'ken-burns':
        return {
          initial: { opacity: 0.4, scale: 1.05 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true, amount: 0.05 },
          transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] as const },
        };
      case 'paper-unfold':
      default:
        return {
          initial: { opacity: 0.4, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.05 },
          transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
        };
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file && onQuickUpload) {
      onQuickUpload(file);
    }
  };

  return (
    <motion.div
      {...getMotionProps()}
      className={`group/archival relative overflow-hidden bg-[#EFE8DC] ${className}`}
    >
      {showImage ? (
        <>
          {!loaded && (
            <div className="absolute inset-0 bg-[#EFE8DC] animate-pulse" aria-hidden="true" />
          )}
          <img
            ref={imgRef}
            src={resolvedUrl!}
            alt={alt}
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover transition-all duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            } ${imgClassName}`}
          />
          {/* Subtle warm film light-leak vignette */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#292724]/15 via-transparent to-[#C6A875]/10"
            aria-hidden="true"
          />

          {/* Quick replace button on hover / touch */}
          {onQuickUpload && (
            <label
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium text-[#F8F5EF] bg-[#181614]/80 hover:bg-[#181614] border border-[#C6A875]/50 backdrop-blur-xs opacity-90 sm:opacity-0 sm:group-hover/archival:opacity-100 transition-opacity cursor-pointer"
            >
              <RefreshCw className="w-3 h-3 text-[#D8BE8F]" />
              <span>Зураг солих</span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onClick={(e) => e.stopPropagation()}
                onChange={handleFileChange}
              />
            </label>
          )}
        </>
      ) : (
        /* Museum-grade archival plate placeholder */
        <div className="relative w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F4EFE5] via-[#EFE8DC] to-[#E6DCCB] border border-[#756354]/15">
          <span className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#C6A875]" aria-hidden="true" />
          <span className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#C6A875]" aria-hidden="true" />
          <span className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#C6A875]" aria-hidden="true" />
          <span className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#C6A875]" aria-hidden="true" />

          {plateLabel && (
            <span className="text-[11px] tracking-[0.18em] uppercase text-[#756354] mb-2">
              {plateLabel}
            </span>
          )}
          {placeholderTitle && (
            <p className="font-serif text-xl text-[#292724] leading-snug max-w-[22ch] text-balance">
              {placeholderTitle}
            </p>
          )}
          {placeholderSubtitle && (
            <p className="mt-2 text-xs text-[#756354] max-w-[26ch] leading-relaxed">
              {placeholderSubtitle}
            </p>
          )}

          {onQuickUpload && (
            <label
              onClick={(e) => e.stopPropagation()}
              className={`${
                plateLabel || placeholderTitle || placeholderSubtitle ? 'mt-4' : ''
              } inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#292724] bg-[#F8F5EF] border border-[#C6A875]/60 hover:border-[#756354] transition-colors cursor-pointer whitespace-nowrap`}
            >
              <ImagePlus className="w-3.5 h-3.5 text-[#756354]" />
              <span>Зураг оруулах</span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handleFileChange}
              />
            </label>
          )}
        </div>
      )}
    </motion.div>
  );
};
