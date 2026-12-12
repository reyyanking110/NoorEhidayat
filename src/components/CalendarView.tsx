import React, { useMemo, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Language } from '../types';
import type { Translations } from '../utils/i18n';
import { gregorianToHijri, HIJRI_MONTHS, SHIA_OCCASIONS } from '../utils/hijriCalendar';

interface CalendarViewProps {
  t: Translations;
  language: Language;
  hijriOffset: number;
  onChangeHijriOffset: (offset: number) => void;
  onBack: () => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  t,
  language,
  hijriOffset,
  onChangeHijriOffset,
  onBack,
}) => {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth()); // 0..11
  const [occasionFilter, setOccasionFilter] = useState<string>('all');

  const todayHijri = gregorianToHijri(today, hijriOffset);

  const monthGrid = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstDay.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells: {
      date: Date;
      hijri: ReturnType<typeof gregorianToHijri>;
      occasions: typeof SHIA_OCCASIONS;
      isToday: boolean;
    }[] = [];

    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(viewYear, viewMonth, d);
      const hijri = gregorianToHijri(date, hijriOffset);
      const occasions = SHIA_OCCASIONS.filter(
        (o) => o.hijriMonth === hijri.month && o.hijriDay === hijri.day
      );
      const isToday =
        date.getFullYear() === today.getFullYear() &&
        date.getMonth() === today.getMonth() &&
        date.getDate() === today.getDate();
      cells.push({ date, hijri, occasions, isToday });
    }

    return { startWeekday, cells };
  }, [viewYear, viewMonth, hijriOffset]);

  const monthTitle = new Intl.DateTimeFormat(
    language === 'ar' ? 'ar-SA' : language === 'ur' ? 'ur-PK' : 'en-US',
    { month: 'long', year: 'numeric' }
  ).format(new Date(viewYear, viewMonth, 1));

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const filteredOccasions = SHIA_OCCASIONS.filter(
    (o) => occasionFilter === 'all' || o.category === occasionFilter
  );

  const weekdaysShort = t.calendar.weekdaysShort;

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

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
            {t.more.islamicCalendar}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {t.home.today}: {todayHijri.day}{' '}
            {language === 'ar'
              ? todayHijri.monthNameAr
              : language === 'ur'
              ? todayHijri.monthNameUr
              : todayHijri.monthNameEn}{' '}
            {todayHijri.year} {t.hijriEra}
          </p>
        </div>

        {/* Manual Hijri Sighting Offset */}
        <div className="flex items-center gap-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] px-4 py-2.5">
          <span className="text-xs text-[var(--text-secondary)]">{t.settings.hijriOffset}</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Decrease Hijri offset"
              onClick={() => onChangeHijriOffset(Math.max(-2, hijriOffset - 1))}
              className="w-8 h-8 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-hairline)] text-xs font-semibold"
            >
              −
            </button>
            <span className="w-10 text-center text-xs font-mono tabular-nums text-[var(--accent-gold)]">
              {hijriOffset > 0 ? `+${hijriOffset}` : hijriOffset}
            </span>
            <button
              type="button"
              aria-label="Increase Hijri offset"
              onClick={() => onChangeHijriOffset(Math.min(2, hijriOffset + 1))}
              className="w-8 h-8 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-hairline)] text-xs font-semibold"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Monthly Gregorian + Hijri Grid */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-4 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">{monthTitle}</h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrevMonth}
              aria-label="Previous month"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-hairline)]"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => {
                setViewYear(today.getFullYear());
                setViewMonth(today.getMonth());
              }}
              className="px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-hairline)] text-xs font-medium min-h-[40px]"
            >
              {t.home.today}
            </button>
            <button
              type="button"
              onClick={goNextMonth}
              aria-label="Next month"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-hairline)]"
            >
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-medium text-[var(--text-muted)]">
          {weekdaysShort.map((d) => (
            <div key={d} className="py-1.5">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: monthGrid.startWeekday }).map((_, i) => (
            <div key={`empty-${i}`} className="min-h-[60px]" />
          ))}
          {monthGrid.cells.map((cell) => {
            const hasOccasion = cell.occasions.length > 0;
            return (
              <div
                key={cell.date.toISOString()}
                title={cell.occasions.map((o) => o.titleEn).join(', ')}
                className={`min-h-[64px] rounded-xl p-2 border flex flex-col justify-between transition-colors ${
                  cell.isToday
                    ? 'bg-[var(--bg-elevated)] border-[var(--accent-gold)]'
                    : hasOccasion
                    ? 'bg-[var(--bg-secondary)] border-[var(--accent-gold)]/40'
                    : 'bg-[var(--bg-secondary)]/50 border-[var(--border-hairline)]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      cell.isToday ? 'text-[var(--accent-gold)]' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {cell.date.getDate()}
                  </span>
                  <span className="text-[11px] tabular-nums text-[var(--text-muted)]">
                    {cell.hijri.day}
                  </span>
                </div>
                <div className="text-[10px] text-[var(--text-secondary)] truncate">
                  {hasOccasion
                    ? language === 'ar'
                      ? cell.occasions[0].titleAr
                      : language === 'ur'
                      ? cell.occasions[0].titleUr
                      : cell.occasions[0].titleEn
                    : cell.hijri.day === 1
                    ? language === 'ar'
                      ? HIJRI_MONTHS[cell.hijri.month - 1].ar
                      : language === 'ur'
                      ? HIJRI_MONTHS[cell.hijri.month - 1].ur
                      : HIJRI_MONTHS[cell.hijri.month - 1].en
                    : ''}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full Shia Occasions List */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            {t.calendar.occasionsTitle}
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: t.calendar.filters.all },
                { id: 'wiladat', label: t.calendar.filters.wiladat },
                { id: 'shahadat', label: t.calendar.filters.shahadat },
                { id: 'eid', label: t.calendar.filters.eid },
                { id: 'amaal', label: t.calendar.filters.amaal },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setOccasionFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium min-h-[34px] ${
                  occasionFilter === f.id
                    ? 'bg-[var(--accent-gold)] text-[#07111F]'
                    : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[var(--border-hairline)]">
          {filteredOccasions.map((occ) => {
            const monthName = HIJRI_MONTHS[occ.hijriMonth - 1];
            return (
              <div key={occ.id} className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {language === 'ar'
                      ? occ.titleAr
                      : language === 'ur'
                      ? occ.titleUr
                      : occ.titleEn}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    {language === 'ar'
                      ? occ.summaryAr
                      : language === 'ur'
                      ? occ.summaryUr
                      : occ.summaryEn}
                  </p>
                </div>
                <div className="text-xs font-medium text-[var(--accent-gold)] whitespace-nowrap shrink-0 tabular-nums">
                  {occ.hijriDay}{' '}
                  {language === 'ar'
                    ? monthName.ar
                    : language === 'ur'
                    ? monthName.ur
                    : monthName.en}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
