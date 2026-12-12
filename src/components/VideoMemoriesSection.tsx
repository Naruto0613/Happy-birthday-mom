import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Film, X, Upload } from 'lucide-react';
import type { VideoMemory } from '../data/memoriesConfig';
import { useResolvedMediaUrl } from './ResolvedMedia';

interface VideoMemoriesSectionProps {
  videos: VideoMemory[];
  onUploadVideo: (videoId: string, file: File) => void;
}

const VideoPosterCard: React.FC<{
  video: VideoMemory;
  onPlay: () => void;
  onUpload: (file: File) => void;
}> = ({ video, onPlay, onUpload }) => {
  const posterUrl = useResolvedMediaUrl(video.posterUrl);
  const resolvedVideo = useResolvedMediaUrl(video.videoUrl);

  return (
    <article className="group border border-[#EFE8DC]/15 bg-[#221F1C] overflow-hidden flex flex-col">
      <div
        role="button"
        tabIndex={0}
        onClick={onPlay}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onPlay();
          }
        }}
        aria-label={`Бичлэг тоглуулах: ${video.title}`}
        className="relative aspect-video bg-[#181614] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A875]"
      >
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={video.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-90 transition-all duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#292724]">
            <Film className="w-10 h-10 text-[#C6A875]/60" />
          </div>
        )}

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#181614]/85 via-[#181614]/25 to-transparent"
          aria-hidden="true"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="w-16 h-16 rounded-full bg-[#F8F5EF]/95 text-[#292724] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-200">
            <Play className="w-6 h-6 ml-0.5 fill-[#292724]" />
          </span>
        </div>

        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[#EFE8DC]">
          <span>{video.category}</span>
          <span className="tabular-nums">
            {resolvedVideo ? 'Бичлэг бэлэн · ' : 'Урьдчилан харах · '}
            {video.duration}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs text-[#D8BE8F] mb-1.5">{video.date}</p>
          <h3 className="font-serif text-2xl text-[#F8F5EF] leading-snug">
            {video.title}
          </h3>
        </div>

        <div className="mt-5 pt-4 border-t border-[#EFE8DC]/10 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onPlay}
            className="text-xs font-medium text-[#D8BE8F] hover:text-[#F8F5EF] transition-colors cursor-pointer"
          >
            {resolvedVideo ? 'Бүтэн дэлгэцээр үзэх' : 'Тоглуулагч нээх / бичлэг оруулах'}
          </button>

          <label className="inline-flex items-center gap-1.5 text-xs text-[#EFE8DC]/80 hover:text-[#F8F5EF] cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-[#C6A875]" />
            <span>{resolvedVideo ? 'MP4 солих' : 'MP4 оруулах'}</span>
            <input
              type="file"
              accept="video/*"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onUpload(file);
              }}
            />
          </label>
        </div>
      </div>
    </article>
  );
};

const FullscreenVideoModal: React.FC<{
  video: VideoMemory | null;
  onClose: () => void;
  onUpload: (videoId: string, file: File) => void;
}> = ({ video, onClose, onUpload }) => {
  const resolvedVideo = useResolvedMediaUrl(video?.videoUrl);
  const resolvedPoster = useResolvedMediaUrl(video?.posterUrl);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#12100E]/96 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Видео тоглуулагч хаах"
            className="absolute top-5 right-5 z-10 p-3 text-[#F8F5EF] border border-[#F8F5EF]/20 hover:border-[#C6A875] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full"
          >
            <div className="aspect-video w-full bg-[#1C1A17] border border-[#F8F5EF]/15 overflow-hidden flex items-center justify-center">
              {resolvedVideo ? (
                <video
                  src={resolvedVideo}
                  poster={resolvedPoster || undefined}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />
              ) : (
                <div className="p-8 text-center max-w-lg">
                  <Film className="w-10 h-10 text-[#C6A875] mx-auto mb-4" />
                  <h3 className="font-serif text-3xl text-[#F8F5EF] mb-3">
                    {video.title}
                  </h3>
                  <p className="text-sm text-[#EFE8DC]/75 leading-relaxed mb-6">
                    Энэ хэсэгт одоогоор видео бичлэг холбогдоогүй байна. Та доорх товчоор MP4/WebM бичлэгээ шууд оруулах эсвэл <code className="text-[#D8BE8F]">src/data/memoriesConfig.ts</code> файлд холбоос нэмнэ үү.
                  </p>
                  <label className="inline-flex items-center gap-2 px-5 py-3 bg-[#F8F5EF] text-[#292724] text-xs font-medium cursor-pointer hover:bg-[#EFE8DC] transition-colors">
                    <Upload className="w-4 h-4" />
                    <span>Видео файл сонгох (MP4 / MOV / WebM)</span>
                    <input
                      type="file"
                      accept="video/*"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) onUpload(video.id, file);
                      }}
                    />
                  </label>
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[#F8F5EF]">
              <div>
                <p className="text-xs text-[#D8BE8F]">{video.date} · {video.category}</p>
                <h4 className="font-serif text-2xl">{video.title}</h4>
              </div>
              <p className="text-sm text-[#EFE8DC]/75 max-w-md">{video.caption}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const VideoMemoriesSection: React.FC<VideoMemoriesSectionProps> = ({
  videos,
  onUploadVideo,
}) => {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const activeVideo = videos.find((v) => v.id === activeVideoId) || null;

  return (
    <section
      id="videos"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#292724] text-[#F8F5EF]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#F8F5EF] leading-[1.12] text-balance">
            Амьд дуу хоолой, хэзээ ч бөхөхгүй инээд.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {videos.map((video) => (
            <VideoPosterCard
              key={video.id}
              video={video}
              onPlay={() => setActiveVideoId(video.id)}
              onUpload={(file) => onUploadVideo(video.id, file)}
            />
          ))}
        </div>
      </div>

      <FullscreenVideoModal
        video={activeVideo}
        onClose={() => setActiveVideoId(null)}
        onUpload={onUploadVideo}
      />
    </section>
  );
};
