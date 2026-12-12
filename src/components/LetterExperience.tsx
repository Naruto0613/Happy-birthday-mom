import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Heart, RotateCcw, FastForward } from 'lucide-react';

interface LetterExperienceProps {
  envelopePrompt: string;
  headline: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  postscript: string;
}

export const LetterExperience: React.FC<LetterExperienceProps> = ({
  envelopePrompt,
  headline,
  salutation,
  paragraphs,
  closing,
  signature,
  postscript,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<'sealed' | 'breaking' | 'opened'>(
    prefersReducedMotion ? 'opened' : 'sealed'
  );
  const [typedChars, setTypedChars] = useState(0);
  const [showFullInstant, setShowFullInstant] = useState(Boolean(prefersReducedMotion));

  const fullBodyText = useMemo(() => paragraphs.join('\n\n'), [paragraphs]);

  useEffect(() => {
    if (stage !== 'opened') return;
    if (showFullInstant || prefersReducedMotion) {
      setTypedChars(fullBodyText.length);
      return;
    }

    setTypedChars(0);
    const interval = window.setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= fullBodyText.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 3;
      });
    }, 24);

    return () => window.clearInterval(interval);
  }, [stage, showFullInstant, fullBodyText, prefersReducedMotion]);

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;
    setStage('breaking');
    window.setTimeout(() => {
      setStage('opened');
    }, 650);
  };

  const handleReset = () => {
    setShowFullInstant(false);
    setTypedChars(0);
    setStage('sealed');
  };

  const visibleText = fullBodyText.slice(0, typedChars);
  const visibleParagraphs = visibleText.split('\n\n');
  const isTypingComplete = typedChars >= fullBodyText.length;

  return (
    <section
      id="letter"
      className="relative py-24 md:py-36 px-6 md:px-12 bg-[#F8F5EF] paper-grain border-b border-[#756354]/12 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <p className="text-xs tracking-[0.2em] uppercase text-[#756354] mb-3">
            Зүрхнээс бичсэн захидал
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#292724] leading-[1.15] text-balance">
            {headline}
          </h2>
        </div>

        {/* Stage 1 & 2: Interactive 3D Cream Envelope with Heart Wax Seal */}
        <AnimatePresence mode="wait">
          {stage !== 'opened' ? (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24, scale: 0.96, transition: { duration: 0.55 } }}
              className="flex flex-col items-center"
            >
              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="group relative w-full max-w-lg aspect-[16/11] perspective-1200 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#C6A875]"
                aria-label="Төрсөн өдрийн захидлыг нээж унших"
              >
                {/* Envelope body */}
                <div className="relative w-full h-full bg-[#EFE8DC] border border-[#756354]/20 shadow-[0_24px_60px_-20px_rgba(41,39,36,0.22)] preserve-3d">
                  {/* Sliding hidden paper edge */}
                  <motion.div
                    animate={stage === 'breaking' ? { y: -28 } : { y: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-4 top-3 bottom-4 bg-[#FCF9F2] border border-[#756354]/10"
                  />

                  {/* Bottom left/right envelope folds */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(148deg, #EFE8DC 49.5%, rgba(117,99,84,0.12) 50%, #E7DEC9 50.5%)',
                    }}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none opacity-85"
                    style={{
                      background:
                        'linear-gradient(212deg, transparent 49.5%, rgba(117,99,84,0.1) 50%, #ECE3D3 50.5%)',
                    }}
                  />

                  {/* 3D Animated Top Flap */}
                  <motion.div
                    initial={{ rotateX: 0 }}
                    animate={stage === 'breaking' ? { rotateX: -165 } : { rotateX: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: 'top center' }}
                    className="absolute inset-x-0 top-0 h-[56%] z-20 backface-hidden"
                  >
                    <svg
                      viewBox="0 0 400 160"
                      preserveAspectRatio="none"
                      className="w-full h-full drop-shadow-[0_6px_12px_rgba(41,39,36,0.08)]"
                    >
                      <polygon
                        points="0,0 400,0 200,152"
                        fill="#F4EEE3"
                        stroke="rgba(117,99,84,0.2)"
                        strokeWidth="1"
                      />
                    </svg>
                  </motion.div>

                  {/* Center Handwritten Prompt + Wax Seal */}
                  <div className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6">
                    <motion.div
                      animate={
                        stage === 'breaking'
                          ? { scale: 1.25, opacity: 0, rotate: 18 }
                          : { scale: 1, opacity: 1 }
                      }
                      transition={{ duration: 0.45 }}
                      className="w-16 h-16 rounded-full bg-gradient-to-br from-[#9E473D] to-[#742B23] border-2 border-[#C6A875]/75 shadow-md flex items-center justify-center group-hover:scale-105 transition-transform duration-200"
                    >
                      <Heart className="w-6 h-6 text-[#F8F5EF] fill-[#F8F5EF]/80" />
                    </motion.div>

                    <p className="mt-5 font-serif italic text-xl sm:text-2xl text-[#292724] bg-[#F8F5EF]/85 px-4 py-1">
                      {envelopePrompt}
                    </p>
                    <span className="mt-2 text-xs tracking-[0.15em] uppercase text-[#756354] group-hover:text-[#292724] transition-colors">
                      Лацыг дарж захидлыг нээнэ үү
                    </span>
                  </div>
                </div>
              </button>
            </motion.div>
          ) : (
            /* Stage 3: Unfolded Cotton Letter Paper */
            <motion.article
              key="opened-letter"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 34, rotateX: 12 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-2xl mx-auto letter-paper border border-[#756354]/20 shadow-[0_28px_70px_-24px_rgba(41,39,36,0.2)] px-7 py-10 sm:px-14 sm:py-16"
            >
              {/* Subtle horizontal fold crease */}
              <div
                className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#756354]/12 to-transparent"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-[#756354]/15">
                <span className="text-xs tracking-[0.18em] uppercase text-[#756354]">
                  Чин сэтгэлийн захидал
                </span>

                <div className="flex items-center gap-3">
                  {!isTypingComplete && (
                    <button
                      type="button"
                      onClick={() => setShowFullInstant(true)}
                      className="inline-flex items-center gap-1.5 text-xs text-[#756354] hover:text-[#292724] transition-colors cursor-pointer"
                    >
                      <FastForward className="w-3.5 h-3.5" />
                      <span>Бүтнээр нь унших</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs text-[#756354] hover:text-[#292724] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Дугтуйнд эвхэх</span>
                  </button>
                </div>
              </div>

              <p className="font-serif italic text-2xl sm:text-3xl text-[#292724] mb-6">
                {salutation}
              </p>

              <div className="space-y-6 font-serif text-xl sm:text-[22px] leading-[1.75] text-[#292724]">
                {visibleParagraphs.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? 'first-letter:text-5xl first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[#756354]' : ''}>
                    {para}
                    {idx === visibleParagraphs.length - 1 && !isTypingComplete && (
                      <span className="inline-block w-0.5 h-5 ml-1 bg-[#C6A875] animate-pulse align-middle" />
                    )}
                  </p>
                ))}
              </div>

              <motion.div
                initial={false}
                animate={{ opacity: isTypingComplete ? 1 : 0.25 }}
                transition={{ duration: 0.6 }}
                className="mt-10 pt-8 border-t border-[#756354]/15"
              >
                <p className="text-sm text-[#756354] mb-2">{closing}</p>
                <p className="font-serif italic text-3xl text-[#292724]">
                  {signature}
                </p>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
