import { DEFAULT_MEMORIES_CONFIG, type GiftConfiguration } from '../data/memoriesConfig';

const LEGACY_CONFIG_KEYS = ['timeless_gift_mom_config_mn_v2', 'timeless_gift_mom_config_mn_v1'];
const CONFIG_STORAGE_KEY = 'timeless_gift_mom_config_mn_v3';
const DB_NAME = 'timeless_gift_mom_media_db';
const DB_STORE = 'media_blobs';

// In-memory cache so freshly uploaded files render instantaneously without waiting for IDB roundtrips
const liveUrlCache = new Map<string, string>();

function openMediaDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(DB_STORE)) {
        db.createObjectStore(DB_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('IndexedDB open failed'));
  });
}

function readImageAsCompressedDataUrl(file: File, maxDimension = 1800): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('File read failed'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!file.type.startsWith('image/')) {
        resolve(result);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export async function saveUploadedMediaBlob(file: File): Promise<string> {
  const mediaId = `idb-media://${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  // Create immediate object URL for instant rendering
  const objectUrl = URL.createObjectURL(file);
  liveUrlCache.set(mediaId, objectUrl);

  try {
    const db = await openMediaDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      const store = tx.objectStore(DB_STORE);
      store.put(file, mediaId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error('IndexedDB write failed'));
    });
    return mediaId;
  } catch {
    // Fallback for restricted/private iframes where IndexedDB is disabled:
    // For images, convert to a compressed DataURL so it still renders & persists when possible.
    if (file.type.startsWith('image/')) {
      try {
        const dataUrl = await readImageAsCompressedDataUrl(file);
        liveUrlCache.set(mediaId, dataUrl);
        return dataUrl;
      } catch {
        return objectUrl;
      }
    }
    return objectUrl;
  }
}

export function getCachedMediaUrlSync(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  if (!rawUrl.startsWith('idb-media://')) return rawUrl;
  return liveUrlCache.get(rawUrl) || null;
}

export async function loadMediaObjectUrl(mediaId: string): Promise<string | null> {
  if (!mediaId.startsWith('idb-media://')) {
    return mediaId;
  }

  const cached = liveUrlCache.get(mediaId);
  if (cached) {
    return cached;
  }

  try {
    const db = await openMediaDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(DB_STORE, 'readonly');
      const store = tx.objectStore(DB_STORE);
      const req = store.get(mediaId);
      req.onsuccess = () => {
        const blob = req.result as Blob | undefined;
        if (blob) {
          const url = URL.createObjectURL(blob);
          liveUrlCache.set(mediaId, url);
          resolve(url);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function clearAllUploadedMedia(): Promise<void> {
  for (const url of liveUrlCache.values()) {
    if (url.startsWith('blob:')) {
      URL.revokeObjectURL(url);
    }
  }
  liveUrlCache.clear();

  try {
    const db = await openMediaDB();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function loadSavedConfig(): GiftConfiguration {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) {
      const legacyV2Raw = localStorage.getItem(LEGACY_CONFIG_KEYS[0]);
      if (legacyV2Raw) {
        const legacyV2 = JSON.parse(legacyV2Raw) as Partial<GiftConfiguration>;
        return {
          ...DEFAULT_MEMORIES_CONFIG,
          ...legacyV2,
          hero: {
            ...DEFAULT_MEMORIES_CONFIG.hero,
            ...legacyV2.hero,
            backgroundPhotoUrl: DEFAULT_MEMORIES_CONFIG.hero.backgroundPhotoUrl,
          },
          letter: { ...DEFAULT_MEMORIES_CONFIG.letter, ...legacyV2.letter },
          finalSurprise: { ...DEFAULT_MEMORIES_CONFIG.finalSurprise, ...legacyV2.finalSurprise },
        };
      }
      const legacyV1Raw = localStorage.getItem(LEGACY_CONFIG_KEYS[1]);
      if (!legacyV1Raw) return DEFAULT_MEMORIES_CONFIG;
      const legacy = JSON.parse(legacyV1Raw) as Partial<GiftConfiguration>;
      return {
        ...DEFAULT_MEMORIES_CONFIG,
        momName: legacy.momName ?? DEFAULT_MEMORIES_CONFIG.momName,
        fromName: legacy.fromName ?? DEFAULT_MEMORIES_CONFIG.fromName,
        birthdayDate: legacy.birthdayDate ?? DEFAULT_MEMORIES_CONFIG.birthdayDate,
        hero: {
          ...DEFAULT_MEMORIES_CONFIG.hero,
          headline: legacy.hero?.headline ?? DEFAULT_MEMORIES_CONFIG.hero.headline,
          subheadline: legacy.hero?.subheadline ?? DEFAULT_MEMORIES_CONFIG.hero.subheadline,
          ambientAudioUrl: legacy.hero?.ambientAudioUrl ?? DEFAULT_MEMORIES_CONFIG.hero.ambientAudioUrl,
        },
        letter: { ...DEFAULT_MEMORIES_CONFIG.letter, ...legacy.letter },
        finalSurprise: {
          ...DEFAULT_MEMORIES_CONFIG.finalSurprise,
          leadQuote: legacy.finalSurprise?.leadQuote ?? DEFAULT_MEMORIES_CONFIG.finalSurprise.leadQuote,
          hiddenMessageBody:
            legacy.finalSurprise?.hiddenMessageBody ??
            DEFAULT_MEMORIES_CONFIG.finalSurprise.hiddenMessageBody,
        },
      };
    }
    const parsed = JSON.parse(raw) as Partial<GiftConfiguration>;
    return {
      ...DEFAULT_MEMORIES_CONFIG,
      ...parsed,
      hero: { ...DEFAULT_MEMORIES_CONFIG.hero, ...parsed.hero },
      letter: { ...DEFAULT_MEMORIES_CONFIG.letter, ...parsed.letter },
      memoryBox: { ...DEFAULT_MEMORIES_CONFIG.memoryBox, ...parsed.memoryBox },
      album: { ...DEFAULT_MEMORIES_CONFIG.album, ...parsed.album },
      voices: { ...DEFAULT_MEMORIES_CONFIG.voices, ...parsed.voices },
      finalSurprise: { ...DEFAULT_MEMORIES_CONFIG.finalSurprise, ...parsed.finalSurprise },
    };
  } catch {
    return DEFAULT_MEMORIES_CONFIG;
  }
}

export function saveConfig(config: GiftConfiguration): void {
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetSavedConfig(): void {
  try {
    localStorage.removeItem(CONFIG_STORAGE_KEY);
  } catch {
    // Ignore
  }
}
