import React from 'react';
import {
  BellRing,
  BookMarked,
  CalendarDays,
  ChevronRight,
  Clock,
  SlidersHorizontal,
} from 'lucide-react';
import type { MoreSubView } from '../types';
import type { Translations } from '../utils/i18n';

interface MoreHubProps {
  t: Translations;
  onSelectSubView: (view: MoreSubView) => void;
}

export const MoreHub: React.FC<MoreHubProps> = ({ t, onSelectSubView }) => {
  const cards: {
    id: Exclude<MoreSubView, 'menu'>;
    title: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'prayer',
      title: t.more.prayerSettings,
      desc: t.more.prayerSettingsDesc,
      icon: Clock,
    },
    {
      id: 'alarms',
      title: t.more.azaanAlarms,
      desc: t.more.azaanAlarmsDesc,
      icon: BellRing,
    },
    {
      id: 'knowledge',
      title: t.more.islamicKnowledge,
      desc: t.more.islamicKnowledgeDesc,
      icon: BookMarked,
    },
    {
      id: 'calendar',
      title: t.more.islamicCalendar,
      desc: t.more.islamicCalendarDesc,
      icon: CalendarDays,
    },
    {
      id: 'settings',
      title: t.more.appSettings,
      desc: t.more.appSettingsDesc,
      icon: SlidersHorizontal,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">{t.more.title}</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectSubView(c.id)}
              className="text-start rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] hover:border-[var(--accent-gold)]/60 p-5 flex items-center justify-between gap-4 transition-colors min-h-[88px]"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[var(--accent-gold)]" />
                </div>
                <div className="min-w-0">
                  <div className="text-base font-semibold text-[var(--text-primary)]">
                    {c.title}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {c.desc}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[var(--text-muted)] shrink-0 rtl:rotate-180" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
