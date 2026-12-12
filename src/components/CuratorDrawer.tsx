import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, Download, RotateCcw, Plus, Check, Trash2, RefreshCw } from 'lucide-react';
import type { GalleryCollectionId, GiftConfiguration } from '../data/memoriesConfig';
import { useResolvedMediaUrl } from './ResolvedMedia';

interface CuratorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  config: GiftConfiguration;
  onUpdateConfig: (updater: (prev: GiftConfiguration) => GiftConfiguration) => void;
  onUploadFile: (file: File) => Promise<string>;
  onUploadPhotoToSlot: (photoId: string, file: File) => Promise<void>;
  onDeletePhoto: (photoId: string) => void;
  onResetAll: () => void;
}

type TabId = 'opening' | 'letter' | 'media' | 'surprise';

const DrawerThumbnail: React.FC<{
  src?: string;
  alt: string;
  emptyText?: string;
  className?: string;
}> = ({ src, alt, emptyText = 'Зураг оруулаагүй байна', className = 'w-20 h-20' }) => {
  const resolved = useResolvedMediaUrl(src);

  if (!resolved) {
    return (
      <div
        className={`${className} shrink-0 bg-[#EFE8DC] border border-[#756354]/20 flex items-center justify-center p-2 text-center text-[10px] text-[#756354] leading-tight`}
      >
        {emptyText}
      </div>
    );
  }

  return (
    <img
      src={resolved}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`${className} shrink-0 object-cover border border-[#756354]/20 bg-[#EFE8DC]`}
    />
  );
};

export const CuratorDrawer: React.FC<CuratorDrawerProps> = ({
  isOpen,
  onClose,
  config,
  onUpdateConfig,
  onUploadFile,
  onUploadPhotoToSlot,
  onDeletePhoto,
  onResetAll,
}) => {
  const [activeTab, setActiveTab] = useState<TabId>('opening');
  const [newPhotoTitle, setNewPhotoTitle] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [newPhotoDate, setNewPhotoDate] = useState('');
  const [newPhotoCol, setNewPhotoCol] = useState<GalleryCollectionId>('05-unforgettable');
  const [isUploading, setIsUploading] = useState(false);
  const [statusNotice, setStatusNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const notify = (type: 'ok' | 'err', text: string) => {
    setStatusNotice({ type, text });
    window.setTimeout(() => {
      setStatusNotice((curr) => (curr?.text === text ? null : curr));
    }, 3500);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'memoriesConfig.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleHeroPhotoUpload = async (file: File) => {
    setIsUploading(true);
    try {
      const mediaId = await onUploadFile(file);
      onUpdateConfig((prev) => ({
        ...prev,
        hero: { ...prev.hero, backgroundPhotoUrl: mediaId },
      }));
      notify('ok', 'Нээлтийн дэвсгэр зураг амжилттай шинэчлэгдлээ.');
    } catch {
      notify('err', 'Зураг оруулахад алдаа гарлаа. Өөр зураг сонгоод дахин оролдоно уу.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleAmbientUpload = async (file: File) => {
    setIsUploading(true);
    try {
      const mediaId = await onUploadFile(file);
      onUpdateConfig((prev) => ({
        ...prev,
        hero: { ...prev.hero, ambientAudioUrl: mediaId },
      }));
      notify('ok', 'Арын хөгжим амжилттай орууллаа.');
    } catch {
      notify('err', 'Аудио файл оруулахад алдаа гарлаа.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleFinalPhotoUpload = async (file: File) => {
    setIsUploading(true);
    try {
      const mediaId = await onUploadFile(file);
      onUpdateConfig((prev) => ({
        ...prev,
        finalSurprise: { ...prev.finalSurprise, familyPhotoUrl: mediaId },
      }));
      notify('ok', 'Төгсгөлийн гэр бүлийн зураг амжилттай шинэчлэгдлээ.');
    } catch {
      notify('err', 'Зураг оруулахад алдаа гарлаа. Дахин оролдоно уу.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleGalleryAdd = async (files: File[]) => {
    if (files.length === 0) return;
    setIsUploading(true);
    try {
      const uploadedPairs: { file: File; mediaId: string }[] = [];
      for (const file of files) {
        const mediaId = await onUploadFile(file);
        uploadedPairs.push({ file, mediaId });
      }

      const customTitle = newPhotoTitle.trim();
      const customCaption = newPhotoCaption.trim();
      const customDate = newPhotoDate.trim();
      const baseTime = Date.now();

      onUpdateConfig((prev) => {
        const newItems = uploadedPairs.map(({ file, mediaId }, index) => {
          const fallbackTitle =
            file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ') || 'Нандин мөч';
          const plateIndex = prev.photos.length + uploadedPairs.length - index;
          return {
            id: `photo-${baseTime}-${index}`,
            collectionId: newPhotoCol,
            title: customTitle
              ? uploadedPairs.length > 1
                ? `${customTitle} (${index + 1})`
                : customTitle
              : fallbackTitle,
            caption: customCaption || 'Гэр бүлийн цомогт нэмсэн дурсамж.',
            date: customDate || 'Гэр бүлийн архив',
            imageUrl: mediaId,
            aspectRatio: 'portrait' as const,
            frameStyle: 'editorial' as const,
            plateNumber: `Хавтас ${String(plateIndex).padStart(2, '0')}`,
          };
        });

        return {
          ...prev,
          photos: [...newItems, ...prev.photos],
        };
      });

      setNewPhotoTitle('');
      setNewPhotoCaption('');
      setNewPhotoDate('');
      notify(
        'ok',
        uploadedPairs.length === 1
          ? 'Шинэ гэрэл зураг цомогт нэмэгдлээ.'
          : `${uploadedPairs.length} гэрэл зураг цомогт нэмэгдлээ.`
      );
    } catch {
      notify('err', 'Зураг оруулахад алдаа гарлаа. Дахин оролдоно уу.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleReplaceExistingPhoto = async (photoId: string, file: File) => {
    setIsUploading(true);
    try {
      await onUploadPhotoToSlot(photoId, file);
      notify('ok', 'Гэрэл зураг амжилттай солигдлоо.');
    } catch {
      notify('err', 'Зураг солиход алдаа гарлаа.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#181614]/65 backdrop-blur-xs flex justify-end"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Дурсамжийн цомгийг өөрчлөх"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl h-full bg-[#F8F5EF] text-[#292724] border-l border-[#756354]/20 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#756354]/15 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl text-[#292724]">
                  Цомгийг өөрчлөх
                </h2>
                <p className="text-xs text-[#756354]">
                  Өөрчлөлт таны хөтөч дээр хадгалагдана. Мөн <code className="text-[#292724]">src/data/memoriesConfig.ts</code> файлаас засах боломжтой.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Цонх хаах"
                className="p-2 text-[#756354] hover:text-[#292724] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="px-6 pt-3 border-b border-[#756354]/15 flex items-center gap-2 overflow-x-auto">
              {(
                [
                  { id: 'opening', label: 'Эхлэл ба Хөгжим' },
                  { id: 'letter', label: 'Захидал' },
                  { id: 'media', label: 'Зургууд' },
                  { id: 'surprise', label: 'Төгсгөлийн бэлэг' },
                ] as { id: TabId; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-[#292724] text-[#292724]'
                      : 'border-transparent text-[#756354] hover:text-[#292724]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Upload feedback banner */}
            {statusNotice && (
              <div
                role="status"
                className={`mx-6 mt-4 px-4 py-2.5 text-xs flex items-center gap-2 border ${
                  statusNotice.type === 'ok'
                    ? 'bg-[#EFE8DC] border-[#C6A875] text-[#292724]'
                    : 'bg-[#F8ECEA] border-[#9E473D]/40 text-[#9E473D]'
                }`}
              >
                {statusNotice.type === 'ok' && <Check className="w-3.5 h-3.5 text-[#756354]" />}
                <span>{statusNotice.text}</span>
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {activeTab === 'opening' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-[#756354] mb-1.5">
                      Ээжийн нэр / дуудах үг
                    </label>
                    <input
                      type="text"
                      value={config.momName}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({ ...prev, momName: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FCF9F2] border border-[#756354]/25"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#756354] mb-1.5">
                      Нээлтийн үндсэн гарчиг
                    </label>
                    <input
                      type="text"
                      value={config.hero.headline}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, headline: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FCF9F2] border border-[#756354]/25"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#756354] mb-1.5">
                      Дэд гарчиг
                    </label>
                    <input
                      type="text"
                      value={config.hero.subheadline}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, subheadline: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FCF9F2] border border-[#756354]/25"
                    />
                  </div>

                  <div className="p-4 bg-[#EFE8DC]/70 border border-[#756354]/15 flex items-center gap-4">
                    <DrawerThumbnail
                      src={config.hero.backgroundPhotoUrl}
                      alt="Нээлтийн дэвсгэр зураг"
                      className="w-20 h-20"
                    />
                    <div className="space-y-2.5">
                      <p className="text-xs font-medium text-[#292724]">
                        Нээлтийн дэвсгэр зураг
                      </p>
                      <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#292724] text-[#F8F5EF] text-xs font-medium cursor-pointer">
                        <Upload className="w-3.5 h-3.5 text-[#C6A875]" />
                        <span>{isUploading ? 'Оруулж байна...' : 'Ээжийн хөрөг зураг оруулах'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            e.target.value = '';
                            if (f) void handleHeroPhotoUpload(f);
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="p-4 bg-[#EFE8DC]/70 border border-[#756354]/15 space-y-3">
                    <p className="text-xs font-medium text-[#292724]">
                      Арын намуухан хөгжим (MP3 / M4A)
                    </p>
                    <p className="text-xs text-[#756354]">
                      Тусгай ая оруулаагүй үед ээж товч дармагц зөөлөн төгөлдөр хуурын ая эгшиглэнэ.
                    </p>
                    <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#F8F5EF] border border-[#756354]/30 text-[#292724] text-xs font-medium cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[#756354]" />
                      <span>Арын хөгжим оруулах</span>
                      <input
                        type="file"
                        accept="audio/*"
                        className="sr-only"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          e.target.value = '';
                          if (f) void handleAmbientUpload(f);
                        }}
                      />
                    </label>
                  </div>
                </>
              )}

              {activeTab === 'letter' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-[#756354] mb-1.5">
                      Захидлын хэсгийн гарчиг
                    </label>
                    <input
                      type="text"
                      value={config.letter.headline}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          letter: { ...prev.letter, headline: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FCF9F2] border border-[#756354]/25"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#756354] mb-1.5">
                      Мэндчилгээний эхлэл
                    </label>
                    <input
                      type="text"
                      value={config.letter.salutation}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          letter: { ...prev.letter, salutation: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FCF9F2] border border-[#756354]/25"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#756354] mb-1.5">
                      Захидлын үндсэн хэсэг (догол мөр хооронд хоосон мөр авна уу)
                    </label>
                    <textarea
                      rows={9}
                      value={config.letter.paragraphs.join('\n\n')}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          letter: {
                            ...prev.letter,
                            paragraphs: e.target.value.split(/\n\s*\n/).filter(Boolean),
                          },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FCF9F2] border border-[#756354]/25 leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#756354] mb-1.5">
                      Гарын үсэг
                    </label>
                    <input
                      type="text"
                      value={config.letter.signature}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          letter: { ...prev.letter, signature: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FCF9F2] border border-[#756354]/25"
                    />
                  </div>
                </>
              )}

              {activeTab === 'media' && (
                <>
                  <div className="p-5 bg-[#FCF9F2] border border-[#756354]/20 space-y-4">
                    <h3 className="font-serif text-xl text-[#292724]">
                      Цомогт гэрэл зураг нэмэх
                    </h3>
                    <select
                      value={newPhotoCol}
                      onChange={(e) => setNewPhotoCol(e.target.value as GalleryCollectionId)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F5EF] border border-[#756354]/25"
                    >
                      {config.collections.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.number} — {c.title}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={newPhotoTitle}
                      onChange={(e) => setNewPhotoTitle(e.target.value)}
                      placeholder="Зургийн гарчиг (заавал биш)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F5EF] border border-[#756354]/25"
                    />
                    <input
                      type="text"
                      value={newPhotoDate}
                      onChange={(e) => setNewPhotoDate(e.target.value)}
                      placeholder="Огноо эсвэл улирал (Жнь: 2012 оны зун)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F5EF] border border-[#756354]/25"
                    />
                    <textarea
                      rows={2}
                      value={newPhotoCaption}
                      onChange={(e) => setNewPhotoCaption(e.target.value)}
                      placeholder="Тайлбар эсвэл дурсамж..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F5EF] border border-[#756354]/25"
                    />
                    <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#292724] text-[#F8F5EF] text-xs font-medium cursor-pointer">
                      <Plus className="w-3.5 h-3.5 text-[#C6A875]" />
                      <span>{isUploading ? 'Оруулж байна...' : 'Гэрэл зураг сонгож оруулах (олноор боломжтой)'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="sr-only"
                        onChange={(e) => {
                          const files = e.target.files ? Array.from(e.target.files) : [];
                          e.target.value = '';
                          if (files.length > 0) void handleGalleryAdd(files);
                        }}
                      />
                    </label>
                  </div>

                  {/* Existing photos management */}
                  <div className="p-5 bg-[#FCF9F2] border border-[#756354]/20 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-xl text-[#292724]">
                        Одоо байгаа гэрэл зургууд
                      </h3>
                      <span className="text-xs text-[#756354] tabular-nums">
                        Нийт {config.photos.length}
                      </span>
                    </div>

                    <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                      {config.photos.map((photo) => (
                        <div
                          key={photo.id}
                          className="flex items-center gap-3 p-2.5 bg-[#F8F5EF] border border-[#756354]/15"
                        >
                          <DrawerThumbnail
                            src={photo.imageUrl}
                            alt={photo.title}
                            emptyText="Хоосон хавтас"
                            className="w-12 h-12"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-medium text-[#292724] truncate">
                              {photo.title}
                            </p>
                            <p className="text-[11px] text-[#756354] truncate">
                              {photo.plateNumber} · {photo.date}
                            </p>
                          </div>
                          <label className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] bg-[#EFE8DC] text-[#292724] hover:bg-[#E4DAC9] cursor-pointer shrink-0">
                            <RefreshCw className="w-3 h-3 text-[#756354]" />
                            <span>{photo.imageUrl ? 'Солих' : 'Оруулах'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                e.target.value = '';
                                if (f) void handleReplaceExistingPhoto(photo.id, f);
                              }}
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => onDeletePhoto(photo.id)}
                            aria-label={`${photo.title} устгах`}
                            className="p-1.5 text-[#756354] hover:text-[#9E473D] transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'surprise' && (
                <>
                  <div className="p-4 bg-[#EFE8DC]/70 border border-[#756354]/15 flex items-center gap-4">
                    <DrawerThumbnail
                      src={config.finalSurprise.familyPhotoUrl}
                      alt="Гэр бүлийн зураг"
                      className="w-20 h-20"
                    />
                    <div className="space-y-2.5">
                      <p className="text-xs font-medium text-[#292724]">
                        Төгсгөлийн гэр бүлийн хөрөг зураг
                      </p>
                      <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#292724] text-[#F8F5EF] text-xs font-medium cursor-pointer">
                        <Upload className="w-3.5 h-3.5 text-[#C6A875]" />
                        <span>{isUploading ? 'Оруулж байна...' : 'Гэр бүлийн зураг оруулах'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            e.target.value = '';
                            if (f) void handleFinalPhotoUpload(f);
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#756354] mb-1.5">
                      Төгсгөлийн эшлэл үг
                    </label>
                    <textarea
                      rows={3}
                      value={config.finalSurprise.leadQuote}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          finalSurprise: {
                            ...prev.finalSurprise,
                            leadQuote: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FCF9F2] border border-[#756354]/25"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#756354] mb-1.5">
                      «Бас нэг зүйл...» нууц зурвас
                    </label>
                    <textarea
                      rows={5}
                      value={config.finalSurprise.hiddenMessageBody}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          finalSurprise: {
                            ...prev.finalSurprise,
                            hiddenMessageBody: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FCF9F2] border border-[#756354]/25"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Footer actions */}
            <div className="px-6 py-4 border-t border-[#756354]/15 bg-[#EFE8DC]/60 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onResetAll}
                className="inline-flex items-center gap-1.5 text-xs text-[#756354] hover:text-[#292724] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Анхны утга руу буцаах</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs border border-[#756354]/30 text-[#292724] hover:border-[#292724] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Тохиргоо татах</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium bg-[#292724] text-[#F8F5EF] cursor-pointer"
                >
                  Болсон
                </button>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
