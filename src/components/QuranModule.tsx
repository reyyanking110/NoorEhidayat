import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  Trash2,
  Volume2,
} from 'lucide-react';
import type {
  AppPreferences,
  AyahBookmark,
  Language,
  LastReadPosition,
  SurahMeta,
} from '../types';
import type { Translations } from '../utils/i18n';
import { loadFullQuranBundle, loadQuranMeta, type QuranDatasetBundle } from '../utils/storage';

interface QuranModuleProps {
  t: Translations;
  language: Language;
  prefs: AppPreferences;
  onUpdatePrefs: (next: AppPreferences) => void;
  bookmarks: AyahBookmark[];
  onToggleBookmark: (item: AyahBookmark) => void;
  lastRead: LastReadPosition | null;
  onSaveLastRead: (pos: LastReadPosition) => void;
  initialTarget?: { surahNumber: number; ayahNumber: number; nonce: number } | null;
  onClearInitialTarget?: () => void;
}

const RECITERS = [
  { id: 'ar.parhizgar', name: 'Shahriar Parhizgar', bitrate: 48 },
  { id: 'ar.husary', name: 'Mahmoud Khalil Al-Husary', bitrate: 128 },
  { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy', bitrate: 128 },
  { id: 'ar.abdulsamad', name: 'Abdul Basit Abdul Samad', bitrate: 64 },
];

export const QuranModule: React.FC<QuranModuleProps> = ({
  t,
  language,
  prefs,
  onUpdatePrefs,
  bookmarks,
  onToggleBookmark,
  lastRead,
  onSaveLastRead,
  initialTarget = null,
  onClearInitialTarget,
}) => {
  const [meta, setMeta] = useState<SurahMeta[]>([]);
  const [bundle, setBundle] = useState<QuranDatasetBundle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [subTab, setSubTab] = useState<'surahs' | 'bookmarks' | 'search'>('surahs');
  const [surahQuery, setSurahQuery] = useState('');
  const [revelationFilter, setRevelationFilter] = useState<'all' | 'Meccan' | 'Medinan'>('all');
  const [ayahSearchQuery, setAyahSearchQuery] = useState('');

  const [selectedSurahNum, setSelectedSurahNum] = useState<number | null>(null);
  const [jumpAyah, setJumpAyah] = useState<number>(1);
  const [playingAyahGlobal, setPlayingAyahGlobal] = useState<number | null>(null);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ayahRefs = useRef<Record<number, HTMLDivElement | null>>({});

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    loadQuranMeta()
      .then((m) => {
        if (!cancelled) {
          setMeta(m);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load Surahs');
          setLoading(false);
        }
      });

    // Background load full verified bundle into memory + IndexedDB
    loadFullQuranBundle()
      .then((b) => {
        if (!cancelled) setBundle(b);
      })
      .catch(() => {
        // handled when user opens a surah
      });

    return () => {
      cancelled = true;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!initialTarget || meta.length === 0) return;
    void openSurah(initialTarget.surahNumber, initialTarget.ayahNumber);
    onClearInitialTarget?.();
  }, [initialTarget?.nonce, meta.length]);

  const ensureBundle = async (): Promise<QuranDatasetBundle | null> => {
    if (bundle) return bundle;
    try {
      const loaded = await loadFullQuranBundle();
      setBundle(loaded);
      return loaded;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load Quran text');
      return null;
    }
  };

  const openSurah = async (surahNumber: number, targetAyah = 1) => {
    setSelectedSurahNum(surahNumber);
    setJumpAyah(targetAyah);
    const loaded = await ensureBundle();
    const surahMeta = meta.find((s) => s.number === surahNumber);
    if (loaded && surahMeta) {
      onSaveLastRead({
        surahNumber,
        ayahNumber: targetAyah,
        surahNameEn: surahMeta.englishName,
        surahNameAr: surahMeta.name,
        updatedAt: Date.now(),
      });
    }
    setTimeout(() => {
      const el = ayahRefs.current[targetAyah];
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  };

  const filteredSurahs = useMemo(() => {
    const q = surahQuery.trim().toLowerCase();
    return meta.filter((s) => {
      if (revelationFilter !== 'all' && s.revelationType !== revelationFilter) return false;
      if (!q) return true;
      return (
        s.englishName.toLowerCase().includes(q) ||
        s.englishNameTranslation.toLowerCase().includes(q) ||
        s.name.includes(q) ||
        String(s.number) === q
      );
    });
  }, [meta, surahQuery, revelationFilter]);

  const ayahSearchResults = useMemo(() => {
    const q = ayahSearchQuery.trim().toLowerCase();
    if (!bundle || q.length < 2) return [];
    const results: {
      surahNumber: number;
      surahNameEn: string;
      ayahNumber: number;
      arabic: string;
      english: string;
      urdu: string;
    }[] = [];
    for (let i = 0; i < bundle.ar.length && results.length < 40; i++) {
      const sAr = bundle.ar[i];
      const sEn = bundle.en[i];
      const sUr = bundle.ur[i];
      const sMeta = bundle.meta[i];
      for (let j = 0; j < sAr.a.length && results.length < 40; j++) {
        const enText = sEn.a[j]?.t ?? '';
        const urText = sUr.a[j]?.t ?? '';
        const arText = sAr.a[j]?.t ?? '';
        if (
          enText.toLowerCase().includes(q) ||
          urText.includes(q) ||
          arText.includes(q)
        ) {
          results.push({
            surahNumber: sMeta.number,
            surahNameEn: sMeta.englishName,
            ayahNumber: sAr.a[j].n,
            arabic: arText,
            english: enText,
            urdu: urText,
          });
        }
      }
    }
    return results;
  }, [bundle, ayahSearchQuery]);

  const activeSurahMeta = useMemo(
    () => meta.find((s) => s.number === selectedSurahNum) ?? null,
    [meta, selectedSurahNum]
  );

  const activeSurahAyahs = useMemo(() => {
    if (!bundle || !selectedSurahNum) return [];
    const idx = selectedSurahNum - 1;
    const arList = bundle.ar[idx]?.a ?? [];
    const enList = bundle.en[idx]?.a ?? [];
    const urList = bundle.ur[idx]?.a ?? [];
    return arList.map((a, i) => ({
      globalNumber: a.g,
      numberInSurah: a.n,
      juz: a.j,
      page: a.p,
      sajda: a.s,
      arabic: a.t,
      english: enList[i]?.t ?? '',
      urdu: urList[i]?.t ?? '',
    }));
  }, [bundle, selectedSurahNum]);

  const playAyahAudio = (globalAyahNum: number) => {
    setAudioError(null);
    if (playingAyahGlobal === globalAyahNum && audioRef.current) {
      audioRef.current.pause();
      setPlayingAyahGlobal(null);
      return;
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const reciter = RECITERS.find((r) => r.id === prefs.reciterId) ?? RECITERS[0];
    const url = `https://cdn.islamic.network/quran/audio/${reciter.bitrate}/${reciter.id}/${globalAyahNum}.mp3`;
    const audio = new Audio(url);
    audioRef.current = audio;
    setIsAudioLoading(true);
    setPlayingAyahGlobal(globalAyahNum);

    audio.oncanplay = () => setIsAudioLoading(false);
    audio.onerror = () => {
      setIsAudioLoading(false);
      setPlayingAyahGlobal(null);
      setAudioError('Audio recitation requires an active internet connection or cached track.');
    };
    audio.onended = () => {
      const idx = activeSurahAyahs.findIndex((a) => a.globalNumber === globalAyahNum);
      if (idx >= 0 && idx + 1 < activeSurahAyahs.length) {
        const nextAyah = activeSurahAyahs[idx + 1];
        ayahRefs.current[nextAyah.numberInSurah]?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
        playAyahAudio(nextAyah.globalNumber);
      } else {
        setPlayingAyahGlobal(null);
      }
    };
    void audio.play().catch(() => {
      setIsAudioLoading(false);
      setPlayingAyahGlobal(null);
    });
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setPlayingAyahGlobal(null);
  };

  if (loading) {
    return (
      <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-8 text-center text-sm text-[var(--text-secondary)]">
        {t.quran.loading}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-8 text-center space-y-3">
        <p className="text-sm text-red-400">{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="px-4 py-2 rounded-xl bg-[var(--accent-gold)] text-[#07111F] text-xs font-semibold"
        >
          Retry
        </button>
      </div>
    );
  }

  // READER VIEW
  if (selectedSurahNum && activeSurahMeta) {
    const firstGlobal = activeSurahAyahs[0]?.globalNumber ?? activeSurahMeta.firstAyahGlobal;
    const currentPlayingIdx = activeSurahAyahs.findIndex(
      (a) => a.globalNumber === playingAyahGlobal
    );

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              stopAudio();
              setSelectedSurahNum(null);
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            <span>{t.quran.backToSurahs}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={selectedSurahNum <= 1}
              onClick={() => void openSurah(selectedSurahNum - 1, 1)}
              aria-label="Previous Surah"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
            <span className="text-xs tabular-nums text-[var(--text-secondary)] px-1">
              {selectedSurahNum} / 114
            </span>
            <button
              type="button"
              disabled={selectedSurahNum >= 114}
              onClick={() => void openSurah(selectedSurahNum + 1, 1)}
              aria-label="Next Surah"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Surah Header & Controls */}
        <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
                {activeSurahMeta.number}. {activeSurahMeta.englishName}
              </h1>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {activeSurahMeta.englishNameTranslation} ·{' '}
                {activeSurahMeta.revelationType === 'Meccan' ? t.quran.meccan : t.quran.medinan} ·{' '}
                {activeSurahMeta.numberOfAyahs} {t.quran.ayahs}
              </p>
            </div>
            <div className="font-arabic text-3xl text-[var(--accent-gold)]">
              {activeSurahMeta.name}
            </div>
          </div>

          {/* Reader Toolbar */}
          <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  playingAyahGlobal ? stopAudio() : playAyahAudio(firstGlobal)
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-gold)] text-[#07111F] text-xs font-semibold min-h-[40px]"
              >
                {playingAyahGlobal ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>{t.quran.pauseAudio}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>{t.quran.playSurah}</span>
                  </>
                )}
              </button>

              {playingAyahGlobal && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Previous Ayah"
                    disabled={currentPlayingIdx <= 0}
                    onClick={() =>
                      currentPlayingIdx > 0 &&
                      playAyahAudio(activeSurahAyahs[currentPlayingIdx - 1].globalNumber)
                    }
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-hairline)] disabled:opacity-40"
                  >
                    <SkipBack className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next Ayah"
                    disabled={currentPlayingIdx >= activeSurahAyahs.length - 1}
                    onClick={() =>
                      currentPlayingIdx < activeSurahAyahs.length - 1 &&
                      playAyahAudio(activeSurahAyahs[currentPlayingIdx + 1].globalNumber)
                    }
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-hairline)] disabled:opacity-40"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <select
                aria-label={t.quran.reciter}
                value={prefs.reciterId}
                onChange={(e) => onUpdatePrefs({ ...prefs, reciterId: e.target.value })}
                className="min-h-[40px] px-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] text-xs text-[var(--text-primary)]"
              >
                {RECITERS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Jump to Ayah & Typography Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                <span>{t.quran.goToAyah}</span>
                <select
                  value={jumpAyah}
                  onChange={(e) => {
                    const n = Number(e.target.value);
                    setJumpAyah(n);
                    ayahRefs.current[n]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    onSaveLastRead({
                      surahNumber: activeSurahMeta.number,
                      ayahNumber: n,
                      surahNameEn: activeSurahMeta.englishName,
                      surahNameAr: activeSurahMeta.name,
                      updatedAt: Date.now(),
                    });
                  }}
                  className="min-h-[38px] px-2.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-hairline)] text-xs text-[var(--text-primary)] tabular-nums"
                >
                  {Array.from({ length: activeSurahMeta.numberOfAyahs }, (_, i) => i + 1).map(
                    (num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    )
                  )}
                </select>
              </label>

              <div className="flex items-center gap-1 bg-[var(--bg-secondary)] border border-[var(--border-hairline)] rounded-lg p-1">
                <button
                  type="button"
                  aria-label="Decrease Arabic font size"
                  onClick={() =>
                    onUpdatePrefs({
                      ...prefs,
                      arabicFontSize: Math.max(20, prefs.arabicFontSize - 2),
                    })
                  }
                  className="px-2.5 py-1 text-xs font-semibold hover:text-[var(--accent-gold)]"
                >
                  A−
                </button>
                <span className="text-xs tabular-nums text-[var(--text-muted)] px-1">
                  {prefs.arabicFontSize}
                </span>
                <button
                  type="button"
                  aria-label="Increase Arabic font size"
                  onClick={() =>
                    onUpdatePrefs({
                      ...prefs,
                      arabicFontSize: Math.min(44, prefs.arabicFontSize + 2),
                    })
                  }
                  className="px-2.5 py-1 text-xs font-semibold hover:text-[var(--accent-gold)]"
                >
                  A+
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  onUpdatePrefs({ ...prefs, showUrduTranslation: !prefs.showUrduTranslation })
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border min-h-[38px] ${
                  prefs.showUrduTranslation
                    ? 'border-[var(--accent-gold)] text-[var(--accent-gold)] bg-[var(--bg-elevated)]'
                    : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                }`}
              >
                اردو
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdatePrefs({
                    ...prefs,
                    showEnglishTranslation: !prefs.showEnglishTranslation,
                  })
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border min-h-[38px] ${
                  prefs.showEnglishTranslation
                    ? 'border-[var(--accent-gold)] text-[var(--accent-gold)] bg-[var(--bg-elevated)]'
                    : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {audioError && <p className="text-xs text-amber-400">{audioError}</p>}
          {isAudioLoading && <p className="text-xs text-[var(--accent-gold)]">Loading recitation...</p>}
        </section>

        {/* Bismillah header for Surahs 2..114 except At-Tawbah (9) */}
        {selectedSurahNum !== 1 && selectedSurahNum !== 9 && (
          <div className="text-center py-4 font-arabic text-2xl sm:text-3xl text-[var(--accent-gold)]">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>
        )}

        {/* Ayahs List */}
        {!bundle ? (
          <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-8 text-center text-sm text-[var(--text-secondary)]">
            {t.quran.loading}
          </div>
        ) : (
          <div className="space-y-4">
            {activeSurahAyahs.map((ayah) => {
              const bookmarkId = `${selectedSurahNum}:${ayah.numberInSurah}`;
              const isBookmarked = bookmarks.some((b) => b.id === bookmarkId);
              const isPlaying = playingAyahGlobal === ayah.globalNumber;
              return (
                <article
                  key={ayah.globalNumber}
                  ref={(el) => {
                    ayahRefs.current[ayah.numberInSurah] = el as HTMLDivElement | null;
                  }}
                  className={`rounded-2xl p-5 sm:p-6 border transition-colors ${
                    isPlaying
                      ? 'bg-[var(--bg-elevated)] border-[var(--accent-gold)]'
                      : 'bg-[var(--bg-card)] border-[var(--border-hairline)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
                    <span className="text-xs tabular-nums text-[var(--text-secondary)]">
                      {selectedSurahNum}:{ayah.numberInSurah} · {t.quran.juzLabel} {ayah.juz} · {t.quran.pageLabel} {ayah.page}
                      {ayah.sajda ? ' · Sajdah' : ''}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => playAyahAudio(ayah.globalNumber)}
                        aria-label={`Play Ayah ${ayah.numberInSurah}`}
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent-gold)] hover:bg-[var(--bg-secondary)]"
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4 text-[var(--accent-gold)]" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onToggleBookmark({
                            id: bookmarkId,
                            surahNumber: selectedSurahNum,
                            ayahNumber: ayah.numberInSurah,
                            surahNameEn: activeSurahMeta.englishName,
                            surahNameAr: activeSurahMeta.name,
                            arabicPreview: ayah.arabic.slice(0, 72),
                            createdAt: Date.now(),
                          })
                        }
                        aria-label={`Bookmark Ayah ${ayah.numberInSurah}`}
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent-gold)] hover:bg-[var(--bg-secondary)]"
                      >
                        <Bookmark
                          className={`w-4 h-4 ${
                            isBookmarked ? 'fill-[var(--accent-gold)] text-[var(--accent-gold)]' : ''
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onSaveLastRead({
                            surahNumber: selectedSurahNum,
                            ayahNumber: ayah.numberInSurah,
                            surahNameEn: activeSurahMeta.englishName,
                            surahNameAr: activeSurahMeta.name,
                            updatedAt: Date.now(),
                          })
                        }
                        className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-gold)] hover:bg-[var(--bg-secondary)]"
                      >
                        {language === 'ur' ? 'نشان لگائیں' : language === 'ar' ? 'حفظ الموضع' : 'Mark Read'}
                      </button>
                    </div>
                  </div>

                  <p
                    className="mt-5 font-arabic leading-[2.2] text-[var(--text-primary)]"
                    style={{ fontSize: `${prefs.arabicFontSize}px` }}
                  >
                    {ayah.arabic}
                  </p>

                  {prefs.showUrduTranslation && (
                    <p
                      className="mt-4 font-urdu text-[var(--text-primary)]/95"
                      style={{ fontSize: `${prefs.translationFontSize + 2}px` }}
                    >
                      {ayah.urdu}
                    </p>
                  )}

                  {prefs.showEnglishTranslation && (
                    <p
                      className="mt-3 text-[var(--text-secondary)] leading-relaxed"
                      style={{ fontSize: `${prefs.translationFontSize}px` }}
                    >
                      {ayah.english}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}

        <p className="text-xs text-[var(--text-muted)] text-center pt-2">
          {t.quran.sourceAttribution}
        </p>
      </div>
    );
  }

  // DIRECTORY / BOOKMARKS / SEARCH VIEW
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">{t.quran.title}</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">{t.quran.subtitle}</p>
      </div>

      {/* Last Read Resume Banner */}
      {lastRead && (
        <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--accent-gold)]/50 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-[var(--accent-gold)] shrink-0" />
            <div>
              <div className="text-xs text-[var(--accent-gold)] font-medium">
                {t.quran.resumeReading}
              </div>
              <div className="text-sm font-semibold text-[var(--text-primary)] mt-0.5">
                {lastRead.surahNameEn} ({lastRead.surahNameAr}) · {t.quran.ayahSingle} {lastRead.ayahNumber}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void openSurah(lastRead.surahNumber, lastRead.ayahNumber)}
            className="px-4 py-2.5 rounded-xl bg-[var(--accent-gold)] text-[#07111F] text-xs font-semibold min-h-[44px] self-start sm:self-auto"
          >
            {t.quran.resumeReading}
          </button>
        </div>
      )}

      {/* Sub-Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border-hairline)] pb-3">
        {(
          [
            { id: 'surahs', label: t.quran.allSurahs },
            { id: 'bookmarks', label: `${t.quran.bookmarks} (${bookmarks.length})` },
            { id: 'search', label: t.quran.ayahSearchTab },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap shrink-0 ${
              subTab === tab.id
                ? 'bg-[var(--accent-gold)] text-[#07111F]'
                : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subTab === 'surahs' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="search"
                value={surahQuery}
                onChange={(e) => setSurahQuery(e.target.value)}
                placeholder={t.quran.searchPlaceholder}
                className="w-full min-h-[44px] ps-10 pe-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] self-start">
              {(['all', 'Meccan', 'Medinan'] as const).map((rev) => (
                <button
                  key={rev}
                  type="button"
                  onClick={() => setRevelationFilter(rev)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium min-h-[36px] whitespace-nowrap ${
                    revelationFilter === rev
                      ? 'bg-[var(--bg-elevated)] text-[var(--accent-gold)]'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {rev === 'all'
                    ? t.quran.allFilter
                    : rev === 'Meccan'
                    ? t.quran.meccan
                    : t.quran.medinan}
                </button>
              ))}
            </div>
          </div>

          {filteredSurahs.length === 0 ? (
            <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-8 text-center text-sm text-[var(--text-secondary)]">
              {t.quran.noResults}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredSurahs.map((s) => (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => void openSurah(s.number, 1)}
                  className="text-start rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] hover:border-[var(--accent-gold)]/60 p-4 transition-colors flex items-center justify-between gap-3 min-h-[76px]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-hairline)] flex items-center justify-center text-xs font-semibold tabular-nums text-[var(--accent-gold)] shrink-0">
                      {s.number}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                        {s.englishName}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] truncate">
                        {s.englishNameTranslation} · {s.numberOfAyahs} {t.quran.ayahs}
                      </div>
                    </div>
                  </div>
                  <span className="font-arabic text-xl text-[var(--accent-gold)] shrink-0">
                    {s.name}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {subTab === 'bookmarks' && (
        <div className="space-y-3">
          {bookmarks.length === 0 ? (
            <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-8 text-center text-sm text-[var(--text-secondary)]">
              {t.quran.noBookmarks}
            </div>
          ) : (
            bookmarks.map((bm) => (
              <div
                key={bm.id}
                className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-4 flex items-center justify-between gap-4"
              >
                <button
                  type="button"
                  onClick={() => void openSurah(bm.surahNumber, bm.ayahNumber)}
                  className="text-start flex-1 min-w-0"
                >
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {bm.surahNameEn} ({bm.surahNameAr}) · {t.quran.ayahSingle} {bm.ayahNumber}
                  </div>
                  <div className="mt-1 font-arabic text-lg text-[var(--text-secondary)] truncate">
                    {bm.arabicPreview}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(bm)}
                  aria-label={`Remove bookmark ${bm.id}`}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {subTab === 'search' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={ayahSearchQuery}
              onChange={(e) => setAyahSearchQuery(e.target.value)}
              placeholder={t.quran.searchAyahPlaceholder}
              className="w-full min-h-[44px] ps-10 pe-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>

          {ayahSearchQuery.trim().length >= 2 && ayahSearchResults.length === 0 && (
            <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-8 text-center text-sm text-[var(--text-secondary)]">
              {t.quran.noResults}
            </div>
          )}

          <div className="space-y-3">
            {ayahSearchResults.map((res) => (
              <button
                key={`${res.surahNumber}:${res.ayahNumber}`}
                type="button"
                onClick={() => void openSurah(res.surahNumber, res.ayahNumber)}
                className="w-full text-start rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] hover:border-[var(--accent-gold)]/60 p-4 space-y-2"
              >
                <div className="text-xs font-medium text-[var(--accent-gold)]">
                  {res.surahNumber}. {res.surahNameEn} · {t.quran.ayahSingle} {res.ayahNumber}
                </div>
                <p className="font-arabic text-xl text-[var(--text-primary)]">{res.arabic}</p>
                <p className="text-xs text-[var(--text-secondary)]">{res.english}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs text-[var(--text-muted)]">{t.quran.sourceAttribution}</p>
    </div>
  );
};
