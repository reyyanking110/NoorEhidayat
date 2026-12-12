import React, { useMemo, useState } from 'react';
import { Check, Search } from 'lucide-react';
import type { Language } from '../types';
import type { Translations } from '../utils/i18n';
import { AMAAL_ITEMS } from '../data/amaal';

interface AmaalModuleProps {
  t: Translations;
  language: Language;
  completedIds: string[];
  onToggleCompleted: (id: string) => void;
}

const CATEGORIES = [
  'all',
  'daily',
  'friday',
  'monthly',
  'ramadan',
  'laylatul_qadr',
  'muharram',
  'arbaeen',
  'special',
] as const;

export const AmaalModule: React.FC<AmaalModuleProps> = ({
  t,
  language,
  completedIds,
  onToggleCompleted,
}) => {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AMAAL_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.titleEn.toLowerCase().includes(q) ||
        item.titleUr.includes(q) ||
        item.titleAr.includes(q) ||
        item.descriptionEn.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--text-primary)]">{t.amaal.title}</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{t.amaal.subtitle}</p>
        </div>

        <div className="relative sm:w-72">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.amaal.searchPlaceholder}
            className="w-full min-h-[44px] ps-10 pe-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold min-h-[38px] whitespace-nowrap transition-colors ${
              category === cat
                ? 'bg-[var(--accent-gold)] text-[#07111F]'
                : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.amaal.categories[cat]}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-8 text-center text-sm text-[var(--text-secondary)]">
          {t.duas.noResults}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const isDone = completedIds.includes(item.id);
            const steps =
              language === 'ar'
                ? item.instructionsAr
                : language === 'ur'
                ? item.instructionsUr
                : item.instructionsEn;

            return (
              <article
                key={item.id}
                className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-medium text-[var(--accent-gold)]">
                      {t.amaal.categories[item.category as keyof typeof t.amaal.categories] ?? item.category.replaceAll('_', ' ')} · {item.sourceRef}
                    </div>
                    <h2 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
                      {language === 'ar'
                        ? item.titleAr
                        : language === 'ur'
                        ? item.titleUr
                        : item.titleEn}
                    </h2>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {language === 'ar'
                        ? item.descriptionAr
                        : language === 'ur'
                        ? item.descriptionUr
                        : item.descriptionEn}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleCompleted(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border min-h-[40px] shrink-0 transition-colors ${
                      isDone
                        ? 'bg-[var(--accent-gold)] text-[#07111F] border-[var(--accent-gold)]'
                        : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--accent-gold)]'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isDone ? t.amaal.completed : t.amaal.markCompleted}</span>
                  </button>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] space-y-2">
                  <h3 className="text-xs font-semibold text-[var(--text-secondary)]">
                    {t.amaal.instructions}
                  </h3>
                  <ol className="space-y-1.5 text-sm text-[var(--text-primary)] list-decimal list-inside">
                    {steps.map((step, i) => (
                      <li key={i} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] p-4 space-y-2">
                  <div className="text-xs font-medium text-[var(--accent-gold)]">
                    {t.amaal.arabicSupplication}
                  </div>
                  <p className="font-arabic text-xl sm:text-2xl leading-[2.1] text-[var(--text-primary)]">
                    {item.arabicText}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {language === 'ur' ? (
                      <span className="font-urdu block text-sm">{item.translationUr}</span>
                    ) : (
                      item.translationEn
                    )}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
