import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BellRing,
  Play,
  Square,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import type { CustomAudioRecord, Language, PrayerAlarmMap, PrayerName } from '../types';
import type { Translations } from '../utils/i18n';
import {
  BUILTIN_AUDIO_TONES,
  getNotificationPermissionState,
  isCapacitorNative,
  playAlarmAudio,
  requestAppNotificationPermission,
  stopAlarmAudio,
  triggerPrayerNotification,
} from '../services/audioAlarmService';
import { idbDeleteCustomAudio, idbListCustomAudio, idbSaveCustomAudio } from '../utils/storage';

interface AlarmsViewProps {
  t: Translations;
  language: Language;
  alarms: PrayerAlarmMap;
  onUpdateAlarms: (next: PrayerAlarmMap) => void;
  onBack: () => void;
}

const ALARM_PRAYERS: Exclude<PrayerName, 'sunrise'>[] = [
  'fajr',
  'dhuhr',
  'asr',
  'maghrib',
  'isha',
];

export const AlarmsView: React.FC<AlarmsViewProps> = ({
  t,
  language,
  alarms,
  onUpdateAlarms,
  onBack,
}) => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [permState, setPermState] = useState<NotificationPermission | 'unsupported'>(() =>
    getNotificationPermissionState()
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [customTracks, setCustomTracks] = useState<CustomAudioRecord[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    void idbListCustomAudio().then(setCustomTracks);
    return () => {
      stopAlarmAudio();
    };
  }, []);

  const handleTogglePlay = async (audioId: string, key: string) => {
    if (playingId === key) {
      stopAlarmAudio();
      setPlayingId(null);
      return;
    }
    try {
      setPlayingId(key);
      await playAlarmAudio(audioId, () => setPlayingId(null));
    } catch {
      setPlayingId(null);
      setStatusMessage('Unable to play audio clip in this browser context.');
    }
  };

  const handleRequestPermission = async () => {
    const result = await requestAppNotificationPermission();
    setPermState(result);
    if (result === 'granted') {
      setStatusMessage(t.alarms.permissionGranted);
    } else if (result === 'denied') {
      setStatusMessage(t.alarms.permissionDenied);
    }
  };

  const handleTestNotification = async () => {
    if (permState === 'default') {
      const result = await requestAppNotificationPermission();
      setPermState(result);
      if (result !== 'granted') {
        setStatusMessage(t.alarms.permissionDenied);
        return;
      }
    }
    const ok = await triggerPrayerNotification(
      `${t.appName} — ${t.prayers.maghrib}`,
      'Test prayer reminder triggered successfully.'
    );
    setStatusMessage(
      ok
        ? 'Test notification sent.'
        : 'Browser blocked or does not support Web Notifications here. Audio preview still works.'
    );
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 12 * 1024 * 1024) {
      setStatusMessage('Please choose an audio file under 12 MB.');
      return;
    }
    const buffer = await file.arrayBuffer();
    const record: CustomAudioRecord = {
      id: `track_${Date.now()}`,
      name: file.name,
      mimeType: file.type || 'audio/mpeg',
      size: file.size,
      createdAt: Date.now(),
      data: buffer,
    };
    await idbSaveCustomAudio(record);
    const updated = await idbListCustomAudio();
    setCustomTracks(updated);
    setStatusMessage(`Saved "${file.name}" to offline IndexedDB.`);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDeleteCustom = async (id: string) => {
    await idbDeleteCustomAudio(id);
    const updated = await idbListCustomAudio();
    setCustomTracks(updated);
  };

  const permissionLabel =
    permState === 'granted'
      ? t.alarms.permissionGranted
      : permState === 'denied'
      ? t.alarms.permissionDenied
      : permState === 'unsupported'
      ? 'Web Notifications unsupported in this environment'
      : t.alarms.permissionDefault;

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

      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">{t.alarms.title}</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">{t.alarms.subtitle}</p>
      </div>

      {/* Notification Permission & Test Card */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <BellRing className="w-4 h-4 text-[var(--accent-gold)]" />
              <span>{permissionLabel}</span>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              Platform: {isCapacitorNative() ? 'Android Native (Capacitor)' : 'Web / Progressive Web App'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {permState !== 'granted' && permState !== 'unsupported' && (
              <button
                type="button"
                onClick={handleRequestPermission}
                className="px-4 py-2.5 rounded-xl border border-[var(--accent-gold)] text-xs font-semibold text-[var(--accent-gold)] hover:bg-[var(--accent-gold)]/10 min-h-[44px]"
              >
                {t.alarms.requestPermission}
              </button>
            )}
            <button
              type="button"
              onClick={handleTestNotification}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-gold)] text-[#07111F] text-xs font-semibold hover:opacity-90 min-h-[44px]"
            >
              <Bell className="w-4 h-4" />
              <span>{t.alarms.testNotification}</span>
            </button>
          </div>
        </div>
        {statusMessage && (
          <p className="text-xs text-[var(--accent-gold)] pt-1">{statusMessage}</p>
        )}
      </section>

      {/* Per-Prayer Alarm Rows */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
        {ALARM_PRAYERS.map((prayer) => {
          const item = alarms[prayer];
          const playKey = `prayer:${prayer}`;
          const isPlaying = playingId === playKey;
          return (
            <div key={prayer} className="p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-center justify-between lg:justify-start gap-6">
                <span className="text-base font-semibold text-[var(--text-primary)] min-w-[90px]">
                  {t.prayers[prayer]}
                </span>
                <div className="flex items-center gap-4">
                  <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer min-h-[40px]">
                    <input
                      type="checkbox"
                      checked={item.enabled}
                      onChange={(e) =>
                        onUpdateAlarms({
                          ...alarms,
                          [prayer]: { ...item, enabled: e.target.checked },
                        })
                      }
                      className="w-4 h-4 accent-[#C9A65B]"
                    />
                    <span>{t.alarms.enableAlarm}</span>
                  </label>

                  <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer min-h-[40px]">
                    <input
                      type="checkbox"
                      checked={item.notificationEnabled}
                      onChange={(e) =>
                        onUpdateAlarms({
                          ...alarms,
                          [prayer]: { ...item, notificationEnabled: e.target.checked },
                        })
                      }
                      className="w-4 h-4 accent-[#C9A65B]"
                    />
                    <span>{t.alarms.notificationToggle}</span>
                  </label>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  aria-label={`${t.prayers[prayer]} ${t.alarms.audioTone}`}
                  value={item.audioId}
                  onChange={(e) =>
                    onUpdateAlarms({
                      ...alarms,
                      [prayer]: { ...item, audioId: e.target.value },
                    })
                  }
                  className="min-h-[44px] px-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] text-xs text-[var(--text-primary)] flex-1 sm:flex-initial"
                >
                  {BUILTIN_AUDIO_TONES.map((tone) => (
                    <option key={tone.id} value={tone.id}>
                      {language === 'ar'
                        ? tone.labelAr
                        : language === 'ur'
                        ? tone.labelUr
                        : tone.labelEn}{' '}
                      ({tone.durationLabel})
                    </option>
                  ))}
                  {customTracks.map((tr) => (
                    <option key={tr.id} value={`custom:${tr.id}`}>
                      Custom: {tr.name}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => void handleTogglePlay(item.audioId, playKey)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-secondary)] hover:border-[var(--accent-gold)] text-xs font-medium text-[var(--text-primary)] min-h-[44px]"
                >
                  {isPlaying ? (
                    <>
                      <Square className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                      <span>{t.alarms.stopAudio}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                      <span>{t.alarms.previewAudio}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Custom Shia Azaan Audio Import */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Volume2 className="w-5 h-5 text-[var(--accent-gold)] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              {t.alarms.uploadCustom}
            </h2>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              {t.alarms.customAudioHelp}
            </p>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          onChange={handleFileUpload}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-secondary)] hover:border-[var(--accent-gold)] text-xs font-semibold text-[var(--text-primary)] min-h-[44px]"
        >
          <Upload className="w-4 h-4 text-[var(--accent-gold)]" />
          <span>{t.alarms.uploadCustom}</span>
        </button>

        {customTracks.length > 0 && (
          <div className="divide-y divide-[var(--border-hairline)] pt-2">
            {customTracks.map((tr) => (
              <div key={tr.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="text-xs text-[var(--text-primary)] truncate">
                  {tr.name} · {(tr.size / 1024).toFixed(0)} KB
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleTogglePlay(`custom:${tr.id}`, `custom:${tr.id}`)}
                    className="p-2 rounded-lg text-[var(--accent-gold)] hover:bg-[var(--bg-secondary)] min-h-[40px] min-w-[40px] flex items-center justify-center"
                    aria-label={`Play ${tr.name}`}
                  >
                    {playingId === `custom:${tr.id}` ? (
                      <Square className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteCustom(tr.id)}
                    className="p-2 rounded-lg text-[var(--text-muted)] hover:text-red-400 hover:bg-[var(--bg-secondary)] min-h-[40px] min-w-[40px] flex items-center justify-center"
                    aria-label={`Delete ${tr.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Browser vs Native Android Architecture Note */}
      <section className="rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] p-6 space-y-2.5">
        <h2 className="text-sm font-semibold text-[var(--text-primary)]">
          {t.alarms.architectureTitle}
        </h2>
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          {t.alarms.architectureWeb}
        </p>
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          {t.alarms.architectureAndroid}
        </p>
      </section>
    </div>
  );
};
