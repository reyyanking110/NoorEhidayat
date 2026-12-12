import React, { useMemo, useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import type { KnowledgeSection, Language } from '../types';
import type { Translations } from '../utils/i18n';
import { KNOWLEDGE_SECTIONS } from '../data/knowledge';

interface KnowledgeViewProps {
  t: Translations;
  language: Language;
  onBack: () => void;
}

export const KnowledgeView: React.FC<KnowledgeViewProps> = ({ t, language, onBack }) => {
  const [cat, setCat] = useState<'all' | KnowledgeSection['category']>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_SECTIONS.filter((sec) => {
      if (cat !== 'all' && sec.category !== cat) return false;
      if (!q) return true;
      return (
        sec.titleEn.toLowerCase().includes(q) ||
        sec.titleUr.includes(q) ||
        sec.titleAr.includes(q) ||
        sec.summaryEn.toLowerCase().includes(q)
      );
    });
  }, [cat, query]);

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] min-h-[44px]"
      >
        <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
        <span>{t.more.back}</span>
      </button>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
            {t.more.islamicKnowledge}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {t.more.islamicKnowledgeDesc}
          </p>
        </div>

        <div className="relative sm:w-64">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.knowledge.searchPlaceholder}
            className="w-full min-h-[44px] ps-10 pe-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'all', label: t.knowledge.tabs.all },
            { id: 'beliefs', label: t.knowledge.tabs.beliefs },
            { id: 'practices', label: t.knowledge.tabs.practices },
            { id: 'infallibles', label: t.knowledge.tabs.infallibles },
            { id: 'terminology', label: t.knowledge.tabs.terminology },
            { id: 'history', label: t.knowledge.tabs.history },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCat(tab.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold min-h-[38px] ${
              cat === tab.id
                ? 'bg-[var(--accent-gold)] text-[#07111F]'
                : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-hairline)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        {filtered.map((sec) => (
          <section
            key={sec.id}
            className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-4"
          >
            <div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                {language === 'ar'
                  ? sec.titleAr
                  : language === 'ur'
                  ? sec.titleUr
                  : sec.titleEn}
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {language === 'ar'
                  ? sec.summaryAr
                  : language === 'ur'
                  ? sec.summaryUr
                  : sec.summaryEn}
              </p>
            </div>

            <div className="divide-y divide-[var(--border-hairline)]">
              {sec.points.map((pt, idx) => (
                <div key={idx} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                  <h3 className="text-sm font-semibold text-[var(--accent-gold)]">
                    {language === 'ar'
                      ? pt.headingAr
                      : language === 'ur'
                      ? pt.headingUr
                      : pt.headingEn}
                  </h3>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                    {language === 'ar'
                      ? pt.bodyAr
                      : language === 'ur'
                      ? pt.bodyUr
                      : pt.bodyEn}
                  </p>
                </div>
              ))}
            </div>

            {(sec.scholarlyNoteEn || sec.sourceRef) && (
              <div className="pt-3 border-t border-[var(--border-hairline)] space-y-1 text-xs text-[var(--text-muted)]">
                {sec.scholarlyNoteEn && (
                  <p className="text-[var(--text-secondary)]">
                    {language === 'ar'
                      ? sec.scholarlyNoteAr
                      : language === 'ur'
                      ? sec.scholarlyNoteUr
                      : sec.scholarlyNoteEn}
                  </p>
                )}
                <p>
                  {t.knowledge.sourceLabel}: {sec.sourceRef}
                </p>
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
};
