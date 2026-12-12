import React, { useMemo, useState } from 'react';
import { CheckCircle2, Plus, RotateCcw } from 'lucide-react';
import type { AppPreferences, Language, TasbeehStoredState } from '../types';
import type { Translations } from '../utils/i18n';
import { TASBEEH_PRESETS } from '../data/tasbeeh';
import { getTasbeehStageProgress, incrementTasbeehCount, decrementTasbeehCount, getTasbeehBeadPositions, getStrandPosition } from '../utils/tasbeehLogic';
import { ArabicAudioPlayer } from './ArabicAudioPlayer';

interface TasbeehModuleProps {
  t: Translations;
  language: Language;
  prefs: AppPreferences;
  tasbeehState: TasbeehStoredState;
  onUpdateTasbeehState: React.Dispatch<React.SetStateAction<TasbeehStoredState>>;
}

export const TasbeehModule: React.FC<TasbeehModuleProps> = ({
  t,
  language,
  prefs,
  tasbeehState,
  onUpdateTasbeehState,
}) => {
  const [activeAudioStage, setActiveAudioStage] = useState<number>(-1);

  const activePreset = useMemo(
    () =>
      TASBEEH_PRESETS.find((p) => p.id === tasbeehState.activePresetId) ?? TASBEEH_PRESETS[0],
    [tasbeehState.activePresetId]
  );

  const count = tasbeehState.counts[activePreset.id] ?? 0;
  const customTarget = tasbeehState.customTargets[activePreset.id];
  const progress = useMemo(
    () => getTasbeehStageProgress(activePreset, count, customTarget),
    [activePreset, count, customTarget]
  );

  const labels = language === 'ur'
    ? { undo: 'واپس', sound: 'آواز', vibration: 'وائبریشن', confirm: 'کیا آپ یہ شمار صفر کرنا چاہتے ہیں؟' }
    : language === 'ar'
    ? { undo: 'تراجع', sound: 'الصوت', vibration: 'الاهتزاز', confirm: 'هل تريد تصفير هذا العداد؟' }
    : { undo: 'Undo', sound: 'Sound', vibration: 'Vibration', confirm: 'Reset this counter to zero?' };
  const strand = getTasbeehBeadPositions(33, getStrandPosition(count, 33));

  const currentStage = activePreset.stages[progress.currentStageIndex] ?? activePreset.stages[0];

  const handleSelectPreset = (id: string) => {
    setActiveAudioStage(-1);
    onUpdateTasbeehState((prev) => ({
      ...prev,
      activePresetId: id,
    }));
  };

  const handleCountTap = () => {
    onUpdateTasbeehState((prev) => {
      const presetId = prev.activePresetId || activePreset.id;
      const currentVal = prev.counts[presetId] ?? 0;
      return {
        ...prev,
        counts: {
          ...prev.counts,
          [presetId]: incrementTasbeehCount(currentVal, 1),
        },
      };
    });
    if (tasbeehState.soundEnabled) {
      try {
        const context = new AudioContext();
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.frequency.value = 620;
        gain.gain.setValueAtTime(0.035, context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.06);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start();
        oscillator.stop(context.currentTime + 0.06);
        oscillator.onended = () => void context.close();
      } catch { /* Audio feedback is optional. */ }
    }
    if (tasbeehState.vibrationEnabled !== false && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(12);
    }
  };

  const handleReset = () => {
    if (count > 0 && !window.confirm(labels.confirm)) return;
    onUpdateTasbeehState((prev) => {
      const presetId = prev.activePresetId || activePreset.id;
      return {
        ...prev,
        counts: {
          ...prev.counts,
          [presetId]: 0,
        },
      };
    });
  };

  const handleUndo = () => {
    onUpdateTasbeehState((prev) => ({
      ...prev,
      counts: { ...prev.counts, [activePreset.id]: decrementTasbeehCount(prev.counts[activePreset.id] ?? 0) },
    }));
  };

  const handleTargetChange = (target: number) => {
    onUpdateTasbeehState((prev) => {
      const presetId = prev.activePresetId || activePreset.id;
      return {
        ...prev,
        customTargets: {
          ...prev.customTargets,
          [presetId]: target,
        },
      };
    });
  };

  const presetTitle =
    language === 'ar'
      ? activePreset.titleAr
      : language === 'ur'
      ? activePreset.titleUr
      : activePreset.titleEn;

  const presetSubtitle =
    language === 'ar'
      ? activePreset.subtitleAr
      : language === 'ur'
      ? activePreset.subtitleUr
      : activePreset.subtitleEn;

  const presetVirtue =
    language === 'ar'
      ? activePreset.virtueAr
      : language === 'ur'
      ? activePreset.virtueUr
      : activePreset.virtueEn;

  const stageRatio =
    progress.currentStageTarget > 0
      ? Math.min(100, (progress.currentStageCount / progress.currentStageTarget) * 100)
      : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">{t.tasbeeh.title}</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">{t.tasbeeh.subtitle}</p>
      </div>

      {/* Preset Selection Tabs */}
      <section aria-label={t.tasbeeh.presetsHeading} className="space-y-2.5">
        <div className="text-xs font-medium text-[var(--text-secondary)]">
          {t.tasbeeh.presetsHeading}
        </div>
        <div className="flex flex-wrap gap-2">
          {TASBEEH_PRESETS.map((preset) => {
            const isSelected = preset.id === activePreset.id;
            const label =
              language === 'ar'
                ? preset.titleAr
                : language === 'ur'
                ? preset.titleUr
                : preset.titleEn;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold min-h-[42px] border transition-colors text-start ${
                  isSelected
                    ? 'bg-[var(--accent-gold)] text-[#07111F] border-[var(--accent-gold)]'
                    : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Counter & Active Dhikr Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left/Primary: Interactive Tasbeeh Counter */}
        <section className="lg:col-span-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
              <span>{t.tasbeeh.stageLabel}</span>
              <span className="tabular-nums">
                {t.tasbeeh.cyclesCompleted}: {progress.completedCycles}
              </span>
            </div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">{presetTitle}</h2>
            <p className="text-xs text-[var(--text-secondary)]">{presetSubtitle}</p>
          </div>

          {/* Current Dhikr Bead Counter */}
          <div className="py-4 flex flex-col items-center justify-center text-center space-y-4">
            <div className="font-arabic text-3xl sm:text-4xl text-[var(--accent-gold)] leading-relaxed">
              {currentStage.arabic}
            </div>
            <div className="text-xs italic text-[var(--text-secondary)]">
              {currentStage.transliteration}
            </div>

            <svg viewBox="0 0 240 240" className="w-full max-w-[220px]" aria-hidden="true">
              <defs>
                <radialGradient id="beadGold" cx="30%" cy="25%">
                  <stop offset="0%" stopColor="#ffe2a0" />
                  <stop offset="55%" stopColor="#b5893e" />
                  <stop offset="100%" stopColor="#523815" />
                </radialGradient>
                <radialGradient id="beadDark" cx="30%" cy="25%">
                  <stop offset="0%" stopColor="#c3aa7d" />
                  <stop offset="55%" stopColor="#695439" />
                  <stop offset="100%" stopColor="#30291f" />
                </radialGradient>
              </defs>
              <circle cx="120" cy="120" r="91" fill="none" stroke="var(--accent-gold)" strokeOpacity=".35" strokeWidth="2" />
              {strand.beads.map((bead) => {
                const radians = (bead.angleDeg - 90) * Math.PI / 180;
                return <circle key={bead.index} cx={120 + 91 * Math.cos(radians)} cy={120 + 91 * Math.sin(radians)} r="6.5"
                  fill={bead.state === 'uncounted' ? 'url(#beadDark)' : 'url(#beadGold)'}
                  stroke="#876b39" strokeWidth=".7" className="transition-all duration-150" />;
              })}
              <ellipse cx="120" cy="23" rx="5" ry="10" fill="url(#beadGold)" />
            </svg>

            <div className="w-full max-w-[260px] space-y-2">
              <div
                dir="ltr"
                className="font-mono text-5xl font-semibold tabular-nums text-[var(--text-primary)]"
              >
                {progress.currentStageCount}
                <span className="text-xl text-[var(--text-muted)]">
                  {' '}
                  / {progress.currentStageTarget}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                <div
                  className="h-full bg-[var(--accent-gold)] transition-transform duration-150 origin-left"
                  style={{ transform: `scaleX(${stageRatio / 100})` }}
                />
              </div>
              <div className="text-xs tabular-nums text-[var(--text-muted)]">
                Total: {progress.totalCount}
              </div>
            </div>

            {progress.isComplete && (
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t.tasbeeh.cycleDone}</span>
              </div>
            )}
          </div>

          {/* Counter Action Buttons */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleCountTap}
              className="w-full min-h-[56px] rounded-2xl bg-[var(--accent-gold)] text-[#07111F] text-base font-semibold flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.99] transition-all"
            >
              <Plus className="w-5 h-5" />
              <span>{t.tasbeeh.tapToCount}</span>
            </button>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
              <label className="flex items-center gap-2 min-h-[44px] cursor-pointer"><input type="checkbox" className="accent-[#C9A65B]" checked={tasbeehState.vibrationEnabled !== false} onChange={(e) => onUpdateTasbeehState((prev) => ({ ...prev, vibrationEnabled: e.target.checked }))} />{labels.vibration}</label>
              <label className="flex items-center gap-2 min-h-[44px] cursor-pointer"><input type="checkbox" className="accent-[#C9A65B]" checked={!!tasbeehState.soundEnabled} onChange={(e) => onUpdateTasbeehState((prev) => ({ ...prev, soundEnabled: e.target.checked }))} />{labels.sound}</label>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button type="button" onClick={handleUndo} disabled={count === 0} className="px-3.5 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] text-xs text-[var(--text-secondary)] min-h-[44px] disabled:opacity-40">{labels.undo}</button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] min-h-[44px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.tasbeeh.reset}</span>
              </button>

              {activePreset.stages.length === 1 && (
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-[var(--text-muted)]">{t.tasbeeh.targetLabel}:</span>
                  {[10, 33, 99, 100].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => handleTargetChange(val)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold tabular-nums min-h-[36px] border ${
                        progress.targetCount === val
                          ? 'border-[var(--accent-gold)] text-[var(--accent-gold)] bg-[var(--bg-elevated)]'
                          : 'border-[var(--border-hairline)] text-[var(--text-secondary)] bg-[var(--bg-secondary)]'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Right/Secondary: Arabic Recitation, Stages & Virtue */}
        <section className="lg:col-span-7 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              {t.tasbeeh.recitationAndText}
            </h2>

            <ArabicAudioPlayer
              itemKey={activePreset.id}
              tracks={activePreset.audioTracks}
              unavailableNote={activePreset.audioUnavailableNoteEn}
              verses={activePreset.stages}
              onActiveVerseChange={setActiveAudioStage}
              t={t}
              language={language}
            />

            <div className="space-y-3 pt-1">
              {activePreset.stages.map((st, idx) => {
                const isStageActive =
                  (activePreset.stages.length > 1 && idx === progress.currentStageIndex) ||
                  activeAudioStage === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-xl border p-4 space-y-2 transition-colors ${
                      isStageActive
                        ? 'bg-[var(--bg-elevated)] border-[var(--accent-gold)]'
                        : 'bg-[var(--bg-secondary)] border-[var(--border-hairline)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <span>
                        {activePreset.stages.length > 1 ? `Phase ${idx + 1}` : presetTitle}
                      </span>
                      <span className="tabular-nums text-[var(--accent-gold)] font-semibold">
                        × {activePreset.stages.length > 1 ? st.count : progress.targetCount}
                      </span>
                    </div>
                    <p
                      className="font-arabic leading-[2.1] text-[var(--text-primary)]"
                      style={{ fontSize: `${Math.max(22, prefs.arabicFontSize - 2)}px` }}
                    >
                      {st.arabic}
                    </p>
                    {prefs.showTransliteration && (
                      <p className="text-xs italic text-[var(--accent-gold)]">
                        {st.transliteration}
                      </p>
                    )}
                    {prefs.showUrduTranslation && (
                      <p className="font-urdu text-sm text-[var(--text-primary)]/95">{st.urdu}</p>
                    )}
                    {prefs.showEnglishTranslation && (
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {st.english}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border-hairline)] space-y-1.5 text-xs">
            <div className="font-semibold text-[var(--text-primary)]">
              {t.tasbeeh.virtueLabel}
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed">{presetVirtue}</p>
            <div className="text-[var(--text-muted)] pt-1">
              {t.tasbeeh.sourceLabel}: {activePreset.sourceRef}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
