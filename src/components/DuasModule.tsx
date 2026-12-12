import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Bookmark, Search } from 'lucide-react';
import type { AppPreferences, DuaItem, Language } from '../types';
import type { Translations } from '../utils/i18n';
import { DUAS_AND_ZIYARAT } from '../data/duas';
import { ArabicAudioPlayer } from './ArabicAudioPlayer';

interface DuasModuleProps {
  t: Translations;
  language: Language;
  prefs: AppPreferences;
  onUpdatePrefs: (next: AppPreferences) => void;
  duaBookmarks: string[];
  onToggleDuaBookmark: (id: string) => void;
  initialLibrary?: 'dua' | 'ziyarat';
  initialItemId?: string | null;
  onClearInitialItem?: () => void;
}

export const DuasModule: React.FC<DuasModuleProps> = ({
  t,
  language,
  prefs,
  onUpdatePrefs,
  duaBookmarks,
  onToggleDuaBookmark,
  initialLibrary = 'dua',
  initialItemId = null,
  onClearInitialItem,
}) => {
  const [libraryFilter, setLibraryFilter] = useState<'dua' | 'ziyarat' | 'saved'>(initialLibrary);
  const [query, setQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<DuaItem | null>(null);
  const [activeVerseIdx, setActiveVerseIdx] = useState<number>(-1);
  const [seekRequest, setSeekRequest] = useState<{ seconds: number; nonce: number } | null>(null);
  const verseRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const prevLibraryRef = useRef(initialLibrary);

  useEffect(() => {
    setLibraryFilter(initialLibrary);
    if (initialItemId) {
      const found = DUAS_AND_ZIYARAT.find((d) => d.id === initialItemId) ?? null;
      setSelectedItem(found);
      setActiveVerseIdx(-1);
      onClearInitialItem?.();
    } else if (prevLibraryRef.current !== initialLibrary) {
      setSelectedItem(null);
      setActiveVerseIdx(-1);
    }
    prevLibraryRef.current = initialLibrary;
  }, [initialLibrary, initialItemId, onClearInitialItem]);

  useEffect(() => {
    if (activeVerseIdx >= 0 && verseRefs.current[activeVerseIdx]) {
      verseRefs.current[activeVerseIdx]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [activeVerseIdx]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DUAS_AND_ZIYARAT.filter((item) => {
      if (libraryFilter === 'saved' && !duaBookmarks.includes(item.id)) return false;
      if (libraryFilter !== 'saved' && item.library !== libraryFilter) return false;
      if (!q) return true;
      return (
        item.titleEn.toLowerCase().includes(q) ||
        item.titleUr.includes(q) ||
        item.titleAr.includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.subtitleEn.toLowerCase().includes(q)
      );
    });
  }, [libraryFilter, query, duaBookmarks]);

  if (selectedItem) {
    const isSaved = duaBookmarks.includes(selectedItem.id);
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setSelectedItem(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            <span>{t.duas.backToList}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleDuaBookmark(selectedItem.id)}
            aria-label="Toggle bookmark"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] text-xs font-medium min-h-[40px]"
          >
            <Bookmark
              className={`w-4 h-4 ${
                isSaved ? 'fill-[var(--accent-gold)] text-[var(--accent-gold)]' : 'text-[var(--text-secondary)]'
              }`}
            />
            <span>{isSaved ? t.duas.saved : t.duas.save}</span>
          </button>
        </div>

        <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-4">
          <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
            {language === 'ar'
              ? selectedItem.titleAr
              : language === 'ur'
              ? selectedItem.titleUr
              : selectedItem.titleEn}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {language === 'ar'
              ? selectedItem.subtitleAr
              : language === 'ur'
              ? selectedItem.subtitleUr
              : selectedItem.subtitleEn}
          </p>

          <div className="text-xs text-[var(--text-muted)] space-y-1">
            <div>
              {t.duas.recommendedTime}:{' '}
              {language === 'ar'
                ? selectedItem.recommendedTimeAr
                : language === 'ur'
                ? selectedItem.recommendedTimeUr
                : selectedItem.recommendedTimeEn}
            </div>
            <div>
              {t.duas.source}: {selectedItem.sourceRef}
            </div>
            {!selectedItem.isCompleteText && selectedItem.completenessNoteEn && (
              <div className="text-[var(--accent-gold)] pt-1">
                {selectedItem.completenessNoteEn}
              </div>
            )}
          </div>

          {/* Verified Arabic Recitation Player */}
          <div className="pt-2">
            <ArabicAudioPlayer
              itemKey={selectedItem.id}
              tracks={selectedItem.audioTracks}
              unavailableNote={selectedItem.audioUnavailableNoteEn}
              verses={selectedItem.verses}
              seekRequest={seekRequest}
              onActiveVerseChange={setActiveVerseIdx}
              t={t}
              language={language}
            />
          </div>

          <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-[var(--bg-secondary)] border border-[var(--border-hairline)] rounded-lg p-1">
              <button
                type="button"
                aria-label="Decrease Dua font size"
                onClick={() =>
                  onUpdatePrefs({
                    ...prefs,
                    arabicFontSize: Math.max(20, prefs.arabicFontSize - 2),
                  })
                }
                className="px-2.5 py-1 text-xs font-semibold"
              >
                A−
              </button>
              <span className="text-xs tabular-nums text-[var(--text-muted)] px-1">
                {prefs.arabicFontSize}
              </span>
              <button
                type="button"
                aria-label="Increase Dua font size"
                onClick={() =>
                  onUpdatePrefs({
                    ...prefs,
                    arabicFontSize: Math.min(44, prefs.arabicFontSize + 2),
                  })
                }
                className="px-2.5 py-1 text-xs font-semibold"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                onUpdatePrefs({ ...prefs, showTransliteration: !prefs.showTransliteration })
              }
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border min-h-[38px] ${
                prefs.showTransliteration
                  ? 'border-[var(--accent-gold)] text-[var(--accent-gold)] bg-[var(--bg-elevated)]'
                  : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
              }`}
            >
              {t.duas.transliteration}
            </button>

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
              {t.duas.urdu}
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
              {t.duas.english}
            </button>
          </div>
        </section>

        <div className="space-y-4">
          {selectedItem.verses.map((v, idx) => {
            const isSyncedActive = activeVerseIdx === idx;
            const hasTimestamp = typeof v.startSeconds === 'number';
            return (
              <div
                key={idx}
                ref={(el) => {
                  verseRefs.current[idx] = el;
                }}
                className={`rounded-2xl border p-6 space-y-3 transition-colors ${
                  isSyncedActive
                    ? 'bg-[var(--bg-elevated)] border-[var(--accent-gold)]'
                    : 'bg-[var(--bg-card)] border-[var(--border-hairline)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span className="tabular-nums">
                    {idx + 1} / {selectedItem.verses.length}
                  </span>
                  {hasTimestamp && (
                    <button
                      type="button"
                      onClick={() =>
                        setSeekRequest({
                          seconds: v.startSeconds!,
                          nonce: Date.now() + idx,
                        })
                      }
                      className="text-[11px] font-medium text-[var(--accent-gold)] hover:underline min-h-[32px] px-1"
                    >
                      {t.audio.play}
                    </button>
                  )}
                </div>

                <p
                  className="font-arabic leading-[2.2] text-[var(--text-primary)]"
                  style={{ fontSize: `${prefs.arabicFontSize}px` }}
                >
                  {v.arabic}
                </p>

                {prefs.showTransliteration && (
                  <p className="text-sm italic text-[var(--accent-gold)] leading-relaxed">
                    {v.transliteration}
                  </p>
                )}

                {prefs.showUrduTranslation && (
                  <p
                    className="font-urdu text-[var(--text-primary)]/95"
                    style={{ fontSize: `${prefs.translationFontSize + 2}px` }}
                  >
                    {v.urdu}
                  </p>
                )}

                {prefs.showEnglishTranslation && (
                  <p
                    className="text-[var(--text-secondary)] leading-relaxed"
                    style={{ fontSize: `${prefs.translationFontSize}px` }}
                  >
                    {v.english}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
          {libraryFilter === 'ziyarat' ? t.duas.ziyaratTab : t.duas.title}
        </h1>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'dua', label: t.duas.duasTab },
              { id: 'ziyarat', label: t.duas.ziyaratTab },
              { id: 'saved', label: `${t.duas.bookmarksOnly} (${duaBookmarks.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setLibraryFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold min-h-[40px] whitespace-nowrap ${
                libraryFilter === tab.id
                  ? 'bg-[var(--accent-gold)] text-[#07111F]'
                  : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative sm:w-72">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.duas.searchPlaceholder}
            className="w-full min-h-[44px] ps-10 pe-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-8 text-center text-sm text-[var(--text-secondary)]">
          {t.duas.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const isSaved = duaBookmarks.includes(item.id);
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] hover:border-[var(--accent-gold)]/60 p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="text-start space-y-2"
                >
                  <div className="text-xs text-[var(--accent-gold)] font-medium">
                    {item.category} · {item.verses.length} {t.duas.sectionsLabel}
                  </div>
                  <h2 className="text-base font-semibold text-[var(--text-primary)]">
                    {language === 'ar'
                      ? item.titleAr
                      : language === 'ur'
                      ? item.titleUr
                      : item.titleEn}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {language === 'ar'
                      ? item.subtitleAr
                      : language === 'ur'
                      ? item.subtitleUr
                      : item.subtitleEn}
                  </p>
                </button>

                <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span className="truncate">{item.sourceRef}</span>
                  <button
                    type="button"
                    onClick={() => onToggleDuaBookmark(item.id)}
                    aria-label={`Bookmark ${item.titleEn}`}
                    className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg hover:bg-[var(--bg-secondary)] shrink-0"
                  >
                    <Bookmark
                      className={`w-4 h-4 ${
                        isSaved
                          ? 'fill-[var(--accent-gold)] text-[var(--accent-gold)]'
                          : 'text-[var(--text-muted)]'
                      }`}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
