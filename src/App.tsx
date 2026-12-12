/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  DEFAULT_MEMORIES_CONFIG,
  type GalleryCollectionId,
  type GiftConfiguration,
} from './data/memoriesConfig';
import {
  clearAllUploadedMedia,
  loadSavedConfig,
  resetSavedConfig,
  saveConfig,
  saveUploadedMediaBlob,
} from './utils/mediaStore';
import { ambientSoundscape } from './utils/ambientAudio';
import { useResolvedMediaUrl } from './components/ResolvedMedia';
import {
  CustomCursor,
  LoadingCurtain,
  MusicFloatingControl,
  SectionIndicator,
} from './components/LuxuryMicroInteractions';
import { OpeningHero } from './components/OpeningHero';
import { LetterExperience } from './components/LetterExperience';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { CuratorDrawer } from './components/CuratorDrawer';

export default function App() {
  const [config, setConfig] = useState<GiftConfiguration>(() => loadSavedConfig());
  const [hasEntered, setHasEntered] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [hasAudioInteracted, setHasAudioInteracted] = useState(false);
  const [isPersonalizeOpen, setIsPersonalizeOpen] = useState(false);
  const [curtainDone, setCurtainDone] = useState(false);

  const customMusicUrl = useResolvedMediaUrl(config.hero.ambientAudioUrl);
  const ambientAudioElRef = useRef<HTMLAudioElement | null>(null);

  // Persist configuration edits
  const updateConfig = useCallback(
    (updater: (prev: GiftConfiguration) => GiftConfiguration) => {
      setConfig((prev) => {
        const next = updater(prev);
        saveConfig(next);
        return next;
      });
    },
    []
  );

  // Handle ambient music playback (starts strictly after user interaction)
  const startMusic = useCallback(() => {
    setHasAudioInteracted(true);
    setIsMusicPlaying(true);
    if (customMusicUrl && ambientAudioElRef.current) {
      ambientSoundscape.stop();
      ambientAudioElRef.current.volume = 0.45;
      void ambientAudioElRef.current.play();
    } else {
      ambientSoundscape.start();
    }
  }, [customMusicUrl]);

  const stopMusic = useCallback(() => {
    setIsMusicPlaying(false);
    ambientSoundscape.stop();
    if (ambientAudioElRef.current) {
      ambientAudioElRef.current.pause();
    }
  }, []);

  const toggleMusic = useCallback(() => {
    setHasAudioInteracted(true);
    if (isMusicPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  }, [isMusicPlaying, startMusic, stopMusic]);

  useEffect(() => {
    if (!isMusicPlaying) return;
    if (customMusicUrl && ambientAudioElRef.current) {
      ambientSoundscape.stop();
      ambientAudioElRef.current.volume = 0.45;
      void ambientAudioElRef.current.play();
    }
  }, [customMusicUrl, isMusicPlaying]);

  useEffect(() => {
    return () => {
      ambientSoundscape.stop();
    };
  }, []);

  const handleEnterMemories = () => {
    setHasEntered(true);
    if (!hasAudioInteracted) {
      startMusic();
    }
    const letterEl = document.getElementById('letter');
    if (letterEl) {
      letterEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Detect scroll past hero so top nav becomes visible naturally
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 0.65) {
        setHasEntered(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleUploadFile = async (file: File) => {
    return saveUploadedMediaBlob(file);
  };

  const handleUploadPhotoToSlot = async (photoId: string, file: File) => {
    const mediaId = await saveUploadedMediaBlob(file);
    updateConfig((prev) => ({
      ...prev,
      photos: prev.photos.map((p) => (p.id === photoId ? { ...p, imageUrl: mediaId } : p)),
    }));
  };

  const handleAddNewPhoto = async (collectionId: GalleryCollectionId, file: File) => {
    const mediaId = await saveUploadedMediaBlob(file);
    updateConfig((prev) => ({
      ...prev,
      photos: [
        {
          id: `photo-${Date.now()}`,
          collectionId,
          title: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ') || 'Шинэ дурсамж',
          caption: 'Гэр бүлийн архивт шууд нэмсэн гэрэл зураг.',
          date: 'Хувийн архив',
          imageUrl: mediaId,
          aspectRatio: 'portrait',
          frameStyle: 'editorial',
          plateNumber: `Хавтас ${String(prev.photos.length + 1).padStart(2, '0')}`,
        },
        ...prev.photos,
      ],
    }));
  };

  const handleAddNewPhotos = async (collectionId: GalleryCollectionId, files: File[]) => {
    const uploaded: { file: File; mediaId: string }[] = [];
    for (const file of files) {
      const mediaId = await saveUploadedMediaBlob(file);
      uploaded.push({ file, mediaId });
    }
    const baseTime = Date.now();
    updateConfig((prev) => {
      const created = uploaded.map(({ file, mediaId }, idx) => ({
        id: `photo-${baseTime}-${idx}`,
        collectionId,
        title: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ') || 'Шинэ дурсамж',
        caption: 'Гэр бүлийн архивт шууд нэмсэн гэрэл зураг.',
        date: 'Хувийн архив',
        imageUrl: mediaId,
        aspectRatio: 'portrait' as const,
        frameStyle: 'editorial' as const,
        plateNumber: `Хавтас ${String(prev.photos.length + uploaded.length - idx).padStart(2, '0')}`,
      }));
      return {
        ...prev,
        photos: [...created, ...prev.photos],
      };
    });
  };

  const handleDeletePhoto = useCallback(
    (photoId: string) => {
      updateConfig((prev) => ({
        ...prev,
        photos: prev.photos.filter((p) => p.id !== photoId),
      }));
    },
    [updateConfig]
  );

  const handleUploadFamilyPhoto = async (file: File) => {
    const mediaId = await saveUploadedMediaBlob(file);
    updateConfig((prev) => ({
      ...prev,
      finalSurprise: { ...prev.finalSurprise, familyPhotoUrl: mediaId },
    }));
  };

  const handleResetAll = async () => {
    stopMusic();
    resetSavedConfig();
    await clearAllUploadedMedia();
    setConfig(DEFAULT_MEMORIES_CONFIG);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F5EF] text-[#292724]">
        {!curtainDone && <LoadingCurtain onDone={() => setCurtainDone(true)} />}
        <CustomCursor />

        {customMusicUrl && (
          <audio ref={ambientAudioElRef} src={customMusicUrl} loop preload="auto" />
        )}

        <SectionIndicator />

        <main>
          <OpeningHero
            kicker={config.hero.kicker}
            headline={config.hero.headline}
            subheadline={config.hero.subheadline}
            ctaText={config.hero.ctaText}
            backgroundPhotoUrl={config.hero.backgroundPhotoUrl}
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={toggleMusic}
            onEnterMemories={handleEnterMemories}
          />

          <LetterExperience
            envelopePrompt={config.letter.envelopePrompt}
            headline={config.letter.headline}
            salutation={config.letter.salutation}
            paragraphs={config.letter.paragraphs}
            closing={config.letter.closing}
            signature={config.letter.signature}
            postscript={config.letter.postscript}
          />

          <PhotoGallerySection
            collections={config.collections}
            photos={config.photos}
            onUploadPhotoToSlot={handleUploadPhotoToSlot}
            onAddNewPhoto={handleAddNewPhoto}
            onAddNewPhotos={handleAddNewPhotos}
            onDeletePhoto={handleDeletePhoto}
          />

          <FinalSurpriseSection
            bloomImageUrl={config.finalSurprise.bloomImageUrl}
            familyPhotoUrl={config.finalSurprise.familyPhotoUrl}
            leadQuote={config.finalSurprise.leadQuote}
            birthdayLine={config.finalSurprise.birthdayLine}
            signature={config.finalSurprise.signature}
            oneMoreThingLabel={config.finalSurprise.oneMoreThingLabel}
            hiddenMessageTitle={config.finalSurprise.hiddenMessageTitle}
            hiddenMessageBody={config.finalSurprise.hiddenMessageBody}
            onUploadFamilyPhoto={(f) => void handleUploadFamilyPhoto(f)}
          />
        </main>

        <footer className="bg-[#151311] text-[#EFE8DC]/65 border-t border-[#F8F5EF]/10 py-10 px-6 md:px-12">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <span>
              {config.momName}дээ хайраар бүтээв · {config.birthdayDate}
            </span>
            <button
              type="button"
              onClick={() => setIsPersonalizeOpen(true)}
              className="text-[#D8BE8F] hover:text-[#F8F5EF] transition-colors cursor-pointer"
            >
              Гэрэл зураг, бичлэг ба захидлыг өөрчлөх
            </button>
          </div>
        </footer>

        <MusicFloatingControl
          isPlaying={isMusicPlaying}
          onToggle={toggleMusic}
          hasInteracted={hasAudioInteracted && hasEntered}
        />

        <CuratorDrawer
          isOpen={isPersonalizeOpen}
          onClose={() => setIsPersonalizeOpen(false)}
          config={config}
          onUpdateConfig={updateConfig}
          onUploadFile={handleUploadFile}
          onUploadPhotoToSlot={handleUploadPhotoToSlot}
          onDeletePhoto={handleDeletePhoto}
          onResetAll={() => void handleResetAll()}
        />
      </div>
    </MotionConfig>
  );
}
