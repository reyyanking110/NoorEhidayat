import React from 'react';
import { Bookmark, BookOpen, HeartHandshake, Sparkles, Trash2 } from 'lucide-react';
import type { AyahBookmark, Language, LastReadPosition } from '../types';
import type { Translations } from '../utils/i18n';
import { DUAS_AND_ZIYARAT } from '../data/duas';

interface BookmarksViewProps {
  t: Translations;
  language: Language;
  quranBookmarks: AyahBookmark[];
  duaBookmarks: string[];
  lastRead: LastReadPosition | null;
  onOpenQuranAyah: (surahNumber: number, ayahNumber: number) => void;
  onRemoveQuranBookmark: (bm: AyahBookmark) => void;
  onOpenDuaOrZiyarat: (id: string, library: 'dua' | 'ziyarat') => void;
  onRemoveDuaBookmark: (id: string) => void;
}

export const BookmarksView: React.FC<BookmarksViewProps> = ({
  t,
  language,
  quranBookmarks,
  duaBookmarks,
  lastRead,
  onOpenQuranAyah,
  onRemoveQuranBookmark,
  onOpenDuaOrZiyarat,
  onRemoveDuaBookmark,
}) => {
  const savedDuas = DUAS_AND_ZIYARAT.filter(
    (item) => item.library === 'dua' && duaBookmarks.includes(item.id)
  );
  const savedZiyarat = DUAS_AND_ZIYARAT.filter(
    (item) => item.library === 'ziyarat' && duaBookmarks.includes(item.id)
  );

  const hasAny =
    Boolean(lastRead) ||
    quranBookmarks.length > 0 ||
    savedDuas.length > 0 ||
    savedZiyarat.length > 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">{t.bookmarks.title}</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">{t.bookmarks.subtitle}</p>
      </div>

      {lastRead && (
        <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--accent-gold)]/50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-[var(--accent-gold)] shrink-0" />
            <div>
              <div className="text-xs font-medium text-[var(--accent-gold)]">
                {t.bookmarks.continueReading}
              </div>
              <div className="text-sm font-semibold text-[var(--text-primary)] mt-0.5">
                {lastRead.surahNameEn} ({lastRead.surahNameAr}) · {t.quran.ayahSingle}{' '}
                <span className="tabular-nums">{lastRead.ayahNumber}</span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenQuranAyah(lastRead.surahNumber, lastRead.ayahNumber)}
            className="px-4 py-2.5 rounded-xl bg-[var(--accent-gold)] text-[#07111F] text-xs font-semibold min-h-[44px] self-start sm:self-auto"
          >
            {t.bookmarks.openReader}
          </button>
        </section>
      )}

      {!hasAny && (
        <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-8 text-center space-y-2">
          <Bookmark className="w-7 h-7 text-[var(--accent-gold)] mx-auto" />
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            {t.bookmarks.emptyTitle}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            {t.bookmarks.emptyBody}
          </p>
        </div>
      )}

      {/* Quran Bookmarks */}
      {quranBookmarks.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--accent-gold)]">
            <BookOpen className="w-4 h-4 shrink-0" />
            <h2>
              {t.bookmarks.quranHeading} ({quranBookmarks.length})
            </h2>
          </div>
          <div className="space-y-3">
            {quranBookmarks.map((bm) => (
              <div
                key={bm.id}
                className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-4 flex items-center justify-between gap-4"
              >
                <button
                  type="button"
                  onClick={() => onOpenQuranAyah(bm.surahNumber, bm.ayahNumber)}
                  className="text-start flex-1 min-w-0 space-y-1"
                >
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {bm.surahNameEn} ({bm.surahNameAr}) · {t.quran.ayahSingle}{' '}
                    <span className="tabular-nums">{bm.ayahNumber}</span>
                  </div>
                  <div className="font-arabic text-lg text-[var(--text-secondary)] truncate">
                    {bm.arabicPreview}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveQuranBookmark(bm)}
                  aria-label={`${t.bookmarks.remove} ${bm.id}`}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[var(--text-muted)] hover:text-red-400 hover:bg-[var(--bg-secondary)] shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Saved Duas */}
      {savedDuas.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--accent-gold)]">
            <HeartHandshake className="w-4 h-4 shrink-0" />
            <h2>
              {t.bookmarks.duasHeading} ({savedDuas.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {savedDuas.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-4 flex items-center justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => onOpenDuaOrZiyarat(item.id, 'dua')}
                  className="text-start flex-1 min-w-0 space-y-1"
                >
                  <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                    {language === 'ar'
                      ? item.titleAr
                      : language === 'ur'
                      ? item.titleUr
                      : item.titleEn}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] truncate">
                    {item.sourceRef}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveDuaBookmark(item.id)}
                  aria-label={`${t.bookmarks.remove} ${item.titleEn}`}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[var(--text-muted)] hover:text-red-400 hover:bg-[var(--bg-secondary)] shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Saved Ziyarat */}
      {savedZiyarat.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--accent-gold)]">
            <Sparkles className="w-4 h-4 shrink-0" />
            <h2>
              {t.bookmarks.ziyaratHeading} ({savedZiyarat.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {savedZiyarat.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-4 flex items-center justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => onOpenDuaOrZiyarat(item.id, 'ziyarat')}
                  className="text-start flex-1 min-w-0 space-y-1"
                >
                  <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                    {language === 'ar'
                      ? item.titleAr
                      : language === 'ur'
                      ? item.titleUr
                      : item.titleEn}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] truncate">
                    {item.sourceRef}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveDuaBookmark(item.id)}
                  aria-label={`${t.bookmarks.remove} ${item.titleEn}`}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[var(--text-muted)] hover:text-red-400 hover:bg-[var(--bg-secondary)] shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
