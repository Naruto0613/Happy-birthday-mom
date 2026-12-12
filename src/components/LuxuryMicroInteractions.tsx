import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Volume2, VolumeX, SlidersHorizontal, Menu, X } from 'lucide-react';

export const LoadingCurtain: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      onDone();
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
      onDone();
    }, 900);
    return () => window.clearTimeout(timer);
  }, [onDone, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8F5EF] text-[#292724]"
          aria-live="polite"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center px-6"
          >
            <p className="text-xs tracking-[0.22em] uppercase text-[#756354] mb-3">
              Төрсөн өдрийн дурсамжийн цомог
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-normal italic text-[#292724]">
              Дурсамжуудыг тань бэлдэж байна...
            </h2>
            <div className="mt-6 w-32 h-px mx-auto bg-[#C6A875]/40 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                className="w-1/2 h-full bg-[#C6A875]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, label, input, textarea, [role="button"]')
      );
      setIsPointer(interactive);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 rounded-full border border-[#C6A875]/75 mix-blend-difference"
      animate={{
        x: pos.x - (isPointer ? 18 : 11),
        y: pos.y - (isPointer ? 18 : 11),
        width: isPointer ? 36 : 22,
        height: isPointer ? 36 : 22,
        opacity: pos.x < 0 ? 0 : 0.85,
      }}
      transition={{ type: 'spring', stiffness: 450, damping: 32, mass: 0.35 }}
    />
  );
};

interface HeaderProps {
  momName: string;
  onOpenPersonalize: () => void;
  showNav: boolean;
}

export const Header: React.FC<HeaderProps> = ({ momName, onOpenPersonalize, showNav }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!showNav) return null;

  const navItems = [
    { href: '#letter', label: 'Захидал' },
    { href: '#gallery', label: 'Зурагнууд' },
    { href: '#videos', label: 'Видео' },
    { href: '#voices', label: 'Дуу хоолой' },
    { href: '#surprise', label: 'Гэнэтийн бэлэг' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F8F5EF]/90 backdrop-blur-md border-b border-[#756354]/15">
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#opening"
          className="font-serif text-xl md:text-2xl font-medium tracking-tight text-[#292724] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C6A875]"
        >
          {momName}дээ
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Үндсэн бүлгүүд"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#756354]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#292724] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C6A875] focus-visible:outline-2 focus-visible:outline-[#C6A875]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenPersonalize}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F8F5EF] bg-[#292724] hover:bg-[#3f3b36] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A875]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#C6A875]" />
            <span>Өөрчлөх</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Цэс хаах' : 'Цэс нээх'}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2.5 text-[#292724] border border-[#756354]/20"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Гар утасны цэс"
          className="md:hidden border-t border-[#756354]/15 bg-[#F8F5EF] px-5 py-3 flex flex-wrap gap-x-6 gap-y-2"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-[#292724] py-2 whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

interface MusicFloatingControlProps {
  isPlaying: boolean;
  onToggle: () => void;
  hasInteracted: boolean;
}

export const MusicFloatingControl: React.FC<MusicFloatingControlProps> = ({
  isPlaying,
  onToggle,
  hasInteracted,
}) => {
  if (!hasInteracted) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? 'Арын хөгжим зогсоох' : 'Арын хөгжим тоглуулах'}
        className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#292724]/92 text-[#F8F5EF] border border-[#C6A875]/45 shadow-lg backdrop-blur-md hover:bg-[#292724] transition-all cursor-pointer whitespace-nowrap min-h-[44px]"
      >
        {isPlaying ? (
          <Volume2 className="w-4 h-4 text-[#C6A875]" />
        ) : (
          <VolumeX className="w-4 h-4 text-[#C6A875]/70" />
        )}
        <span className="text-xs font-medium tracking-wide">
          {isPlaying ? 'Төгөлдөр хуур зогсоох' : 'Төгөлдөр хуур асаах'}
        </span>
      </button>
    </div>
  );
};

const CHAPTERS = [
  { id: 'opening', label: 'Эхлэл' },
  { id: 'letter', label: 'Захидал' },
  { id: 'gallery', label: 'Гэрэл зураг' },
  { id: 'surprise', label: 'Гэнэтийн бэлэг' },
];

export const SectionIndicator: React.FC = () => {
  const [activeId, setActiveId] = useState('opening');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { threshold: [0.25, 0.55], rootMargin: '-15% 0px -35% 0px' }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Бүлгийн дараалал"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className="group flex items-center gap-2.5 py-0.5 focus-visible:outline-2 focus-visible:outline-[#C6A875]"
          >
            <span
              className={`text-[11px] tracking-wide transition-opacity duration-200 ${
                isActive
                  ? 'opacity-100 text-[#292724] font-medium bg-[#F8F5EF]/85 px-2 py-0.5'
                  : 'opacity-0 group-hover:opacity-100 text-[#756354] bg-[#F8F5EF]/85 px-2 py-0.5'
              }`}
            >
              {chapter.label}
            </span>
            <span
              className={`block transition-all duration-300 ${
                isActive ? 'w-6 h-[2px] bg-[#C6A875]' : 'w-2.5 h-[1px] bg-[#756354]/40 group-hover:w-4 group-hover:bg-[#756354]'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
};
