import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Mic, Upload } from 'lucide-react';
import type { VoiceRecording } from '../data/memoriesConfig';
import { useResolvedMediaUrl } from './ResolvedMedia';
import { ambientSoundscape } from '../utils/ambientAudio';

interface VoicesSectionProps {
  headline: string;
  subtitle: string;
  recordings: VoiceRecording[];
  onUploadAudio: (recordingId: string, file: File) => void;
  onAddRecording: (speaker: string, relationship: string, title: string, file: File) => void;
}

const WAVE_BARS = [24, 48, 34, 68, 52, 82, 42, 74, 60, 90, 46, 64, 38, 78, 54, 44, 66, 36, 58, 30, 50, 72, 40, 28];

const VoicePlayerCard: React.FC<{
  recording: VoiceRecording;
  isActive: boolean;
  onSelectPlay: () => void;
  onStop: () => void;
  onUpload: (file: File) => void;
}> = ({ recording, isActive, onSelectPlay, onStop, onUpload }) => {
  const resolvedAudio = useResolvedMediaUrl(recording.audioUrl);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [currentSec, setCurrentSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isActive) {
      if (resolvedAudio) {
        void audio.play();
      } else {
        // Gentle chime preview if user hasn't uploaded a real voice file yet
        ambientSoundscape.playSoftChimeSequence();
        const timer = window.setTimeout(() => {
          onStop();
        }, 3200);
        return () => window.clearTimeout(timer);
      }
    } else {
      audio.pause();
    }
  }, [isActive, resolvedAudio, onStop]);

  const formatTime = (sec: number) => {
    if (!Number.isFinite(sec) || sec <= 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <article
      className={`p-7 border transition-colors ${
        isActive
          ? 'bg-[#FCF9F2] border-[#C6A875] shadow-[0_18px_45px_-22px_rgba(41,39,36,0.2)]'
          : 'bg-[#F8F5EF] border-[#756354]/15'
      }`}
    >
      {resolvedAudio && (
        <audio
          ref={audioRef}
          src={resolvedAudio}
          onTimeUpdate={(e) => {
            const el = e.currentTarget;
            setCurrentSec(el.currentTime);
            if (el.duration) {
              setDurationSec(el.duration);
              setProgress((el.currentTime / el.duration) * 100);
            }
          }}
          onLoadedMetadata={(e) => setDurationSec(e.currentTarget.duration)}
          onEnded={() => {
            setProgress(0);
            setCurrentSec(0);
            onStop();
          }}
        />
      )}

      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#756354] mb-1">
            <span className="font-medium text-[#292724]">{recording.speaker}</span>
            <span aria-hidden="true">·</span>
            <span>{recording.relationship}</span>
          </div>
          <h3 className="font-serif text-2xl text-[#292724] leading-snug">
            {recording.title}
          </h3>
        </div>

        <button
          type="button"
          onClick={isActive ? onStop : onSelectPlay}
          aria-label={isActive ? `${recording.title} зогсоох` : `${recording.title} тоглуулах`}
          className="w-12 h-12 shrink-0 rounded-full bg-[#292724] text-[#F8F5EF] hover:bg-[#3f3b36] flex items-center justify-center transition-colors cursor-pointer"
        >
          {isActive ? (
            <Pause className="w-4 h-4 text-[#C6A875]" />
          ) : (
            <Play className="w-4 h-4 ml-0.5 text-[#F8F5EF]" />
          )}
        </button>
      </div>

      {/* Interactive Waveform */}
      <div className="mt-6 flex items-end gap-1 h-12" aria-hidden="true">
        {WAVE_BARS.map((height, idx) => {
          const barPct = ((idx + 1) / WAVE_BARS.length) * 100;
          const played = isActive && (resolvedAudio ? barPct <= progress : true);
          return (
            <motion.span
              key={idx}
              animate={
                isActive
                  ? {
                      scaleY: [1, 0.55 + ((idx % 4) * 0.18), 1],
                    }
                  : { scaleY: 1 }
              }
              transition={
                isActive
                  ? {
                      repeat: Infinity,
                      duration: 0.75 + (idx % 3) * 0.2,
                      ease: 'easeInOut',
                    }
                  : undefined
              }
              style={{ height: `${height}%`, transformOrigin: 'bottom' }}
              className={`flex-1 transition-colors ${
                played ? 'bg-[#C6A875]' : 'bg-[#756354]/25'
              }`}
            />
          );
        })}
      </div>

      <p className="mt-4 font-serif italic text-lg text-[#756354] leading-relaxed">
        {recording.transcriptSnippet}
      </p>

      <div className="mt-5 pt-4 border-t border-[#756354]/12 flex flex-wrap items-center justify-between gap-3 text-xs text-[#756354]">
        <span className="tabular-nums">
          {resolvedAudio
            ? `${formatTime(currentSec)} / ${formatTime(durationSec) || recording.durationLabel}`
            : `${recording.date} · ${recording.durationLabel}`}
        </span>

        <label className="inline-flex items-center gap-1.5 text-[#292724] hover:text-[#756354] font-medium cursor-pointer">
          <Upload className="w-3.5 h-3.5 text-[#C6A875]" />
          <span>{resolvedAudio ? 'Дуу солих' : 'Дуу хоолой оруулах'}</span>
          <input
            type="file"
            accept="audio/*"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onUpload(file);
            }}
          />
        </label>
      </div>
    </article>
  );
};

export const VoicesSection: React.FC<VoicesSectionProps> = ({
  headline,
  subtitle,
  recordings,
  onUploadAudio,
  onAddRecording,
}) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [speaker, setSpeaker] = useState('');
  const [relationship, setRelationship] = useState('');
  const [title, setTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!speaker.trim() || !title.trim() || !selectedFile) return;
    onAddRecording(
      speaker.trim(),
      relationship.trim() || 'Family Member',
      title.trim(),
      selectedFile
    );
    setSpeaker('');
    setRelationship('');
    setTitle('');
    setSelectedFile(null);
    setShowAdd(false);
  };

  return (
    <section
      id="voices"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#EFE8DC]/60 border-b border-[#756354]/12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#756354] mb-3">
              Сэтгэлийн дуу хоолой
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#292724] leading-[1.12]">
              {headline}
            </h2>
            <p className="mt-3 text-sm text-[#756354]">{subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => setShowAdd((v) => !v)}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2.5 text-xs font-medium bg-[#292724] text-[#F8F5EF] hover:bg-[#3f3b36] transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
          >
            <Mic className="w-3.5 h-3.5 text-[#C6A875]" />
            <span>{showAdd ? 'Болих' : 'Дуу хоолой нэмэх'}</span>
          </button>
        </div>

        {showAdd && (
          <form
            onSubmit={handleAdd}
            className="mb-12 p-6 sm:p-8 bg-[#FCF9F2] border border-[#C6A875]/50 max-w-2xl space-y-4"
          >
            <h3 className="font-serif text-2xl text-[#292724]">
              Төрсөн өдрийн дуут мэндчилгээ нэмэх
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                value={speaker}
                onChange={(e) => setSpeaker(e.target.value)}
                placeholder="Ярьж буй хүний нэр (Жнь: Сараа)"
                className="px-3.5 py-2.5 text-sm bg-[#F8F5EF] border border-[#756354]/25"
                required
              />
              <input
                type="text"
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                placeholder="Таны юу болох (Жнь: Охин)"
                className="px-3.5 py-2.5 text-sm bg-[#F8F5EF] border border-[#756354]/25"
              />
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Мэндчилгээний гарчиг"
              className="w-full px-3.5 py-2.5 text-sm bg-[#F8F5EF] border border-[#756354]/25"
              required
            />
            <div className="flex flex-wrap items-center gap-4">
              <input
                type="file"
                accept="audio/*"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="text-xs text-[#756354]"
                required
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#292724] text-[#F8F5EF] text-xs font-medium cursor-pointer"
              >
                Цомогт нэмэх
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recordings.map((rec) => (
            <VoicePlayerCard
              key={rec.id}
              recording={rec}
              isActive={activeId === rec.id}
              onSelectPlay={() => setActiveId(rec.id)}
              onStop={() => setActiveId(null)}
              onUpload={(file) => onUploadAudio(rec.id, file)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
