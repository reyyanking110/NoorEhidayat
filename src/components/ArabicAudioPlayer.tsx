import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { AudioTrackInfo, Language } from '../types';
import type { Translations } from '../utils/i18n';
import { formatAudioTime, getSyncedVerseIndex } from '../utils/tasbeehLogic';

interface ArabicAudioPlayerProps {
  itemKey: string;
  tracks?: AudioTrackInfo[];
  unavailableNote?: string;
  verses?: { startSeconds?: number }[];
  seekRequest?: { seconds: number; nonce: number } | null;
  onActiveVerseChange?: (index: number) => void;
  t: Translations;
  language: Language;
}

export const ArabicAudioPlayer: React.FC<ArabicAudioPlayerProps> = ({
  itemKey,
  tracks = [],
  unavailableNote,
  verses = [],
  seekRequest,
  onActiveVerseChange,
  t,
  language,
}) => {
  const [selectedTrackId, setSelectedTrackId] = useState<string>(tracks[0]?.id ?? '');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isRepeating, setIsRepeating] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastVerseIdxRef = useRef<number>(-1);
  const repeatRef = useRef<boolean>(false);

  useEffect(() => {
    repeatRef.current = isRepeating;
  }, [isRepeating]);

  const activeTrack = tracks.find((tr) => tr.id === selectedTrackId) ?? tracks[0];

  const resetPlaybackState = () => {
    const el = audioRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
    setIsPlaying(false);
    setIsLoading(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError(null);
    lastVerseIdxRef.current = -1;
    onActiveVerseChange?.(-1);
  };

  useEffect(() => {
    setSelectedTrackId(tracks[0]?.id ?? '');
    resetPlaybackState();
  }, [itemKey]);

  useEffect(() => {
    resetPlaybackState();
  }, [activeTrack?.audioUrl]);

  const syncHighlightForTime = (sec: number) => {
    if (!activeTrack?.hasSyncedTimings || verses.length === 0) return;
    const nextIdx = getSyncedVerseIndex(sec, verses);
    if (nextIdx !== lastVerseIdxRef.current) {
      lastVerseIdxRef.current = nextIdx;
      onActiveVerseChange?.(nextIdx);
    }
  };

  // Handle external seek requests (e.g. clicking a synced verse)
  useEffect(() => {
    if (!seekRequest || !activeTrack || !audioRef.current) return;
    const audio = audioRef.current;
    const targetSec = Math.max(0, seekRequest.seconds);
    audio.currentTime = targetSec;
    setCurrentTime(targetSec);
    syncHighlightForTime(targetSec);
    if (audio.paused) {
      setIsLoading(true);
      void audio.play().catch(() => {
        setIsLoading(false);
        setIsPlaying(false);
      });
    }
  }, [seekRequest?.nonce]);

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!activeTrack || !audio) return;
    setAudioError(null);

    if (!audio.paused) {
      audio.pause();
      return;
    }

    setIsLoading(true);
    void audio.play().catch(() => {
      setIsLoading(false);
      setIsPlaying(false);
      setAudioError(t.audio.errorLoad);
    });
  };

  const handleReplay = () => {
    const audio = audioRef.current;
    if (!activeTrack || !audio) return;
    setAudioError(null);
    audio.currentTime = 0;
    setCurrentTime(0);
    lastVerseIdxRef.current = -1;
    onActiveVerseChange?.(-1);
    setIsLoading(true);
    void audio.play().catch(() => {
      setIsLoading(false);
      setIsPlaying(false);
      setAudioError(t.audio.errorLoad);
    });
  };

  const handleStop = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setIsLoading(false);
    setCurrentTime(0);
    lastVerseIdxRef.current = -1;
    onActiveVerseChange?.(-1);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextSec = Number(e.target.value);
    setCurrentTime(nextSec);
    if (audioRef.current) {
      audioRef.current.currentTime = nextSec;
    }
    syncHighlightForTime(nextSec);
  };

  const handleRetry = () => {
    const audio = audioRef.current;
    setAudioError(null);
    if (!audio) return;
    audio.load();
    handleTogglePlay();
  };

  if (!activeTrack) {
    return (
      <div className="rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] p-4 flex items-start gap-3">
        <VolumeX className="w-5 h-5 text-[var(--text-muted)] shrink-0 mt-0.5" />
        <div className="space-y-1 min-w-0">
          <div className="text-xs font-semibold text-[var(--text-primary)]">
            {t.audio.unavailableTitle}
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {unavailableNote || t.audio.unavailableDefault}
          </p>
        </div>
      </div>
    );
  }

  const maxDuration = duration > 0 ? duration : 100;
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const syncNote =
    language === 'ar'
      ? activeTrack.syncNoteAr
      : language === 'ur'
      ? activeTrack.syncNoteUr
      : activeTrack.syncNoteEn;

  return (
    <div className="rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] p-4 space-y-3.5">
      <audio
        ref={audioRef}
        src={activeTrack.audioUrl}
        preload="metadata"
        className="hidden"
        onLoadedMetadata={(e) => {
          const dur = e.currentTarget.duration;
          if (Number.isFinite(dur)) setDuration(dur);
          setIsLoading(false);
        }}
        onCanPlay={() => setIsLoading(false)}
        onPlaying={() => {
          setIsPlaying(true);
          setIsLoading(false);
          setAudioError(null);
        }}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          const sec = el.currentTime || 0;
          setCurrentTime(sec);
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
          }
          syncHighlightForTime(sec);
        }}
        onEnded={(e) => {
          const el = e.currentTarget;
          if (repeatRef.current) {
            el.currentTime = 0;
            setCurrentTime(0);
            void el.play().catch(() => setIsPlaying(false));
          } else {
            setIsPlaying(false);
            setCurrentTime(0);
            el.currentTime = 0;
            lastVerseIdxRef.current = -1;
            onActiveVerseChange?.(-1);
          }
        }}
        onError={() => {
          setIsLoading(false);
          setIsPlaying(false);
          setAudioError(t.audio.errorLoad);
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Volume2 className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
          <span className="text-xs font-semibold text-[var(--text-primary)] truncate">
            {t.audio.recitationHeading}
          </span>
          {activeTrack.hasSyncedTimings && (
            <span className="text-[11px] text-[var(--accent-gold)] hidden sm:inline">
              · {t.audio.syncedActive}
            </span>
          )}
        </div>

        {tracks.length > 1 ? (
          <select
            aria-label={t.audio.reciter}
            value={activeTrack.id}
            onChange={(e) => setSelectedTrackId(e.target.value)}
            className="min-h-[36px] px-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] text-xs text-[var(--text-primary)]"
          >
            {tracks.map((tr) => (
              <option key={tr.id} value={tr.id}>
                {tr.reciterName}
              </option>
            ))}
          </select>
        ) : (
          <span className="text-xs text-[var(--text-secondary)]">{activeTrack.reciterName}</span>
        )}
      </div>

      {/* Progress Slider & Timestamps */}
      <div className="space-y-1.5" dir="ltr">
        <div className="relative flex items-center">
          <input
            type="range"
            min={0}
            max={maxDuration}
            step={0.25}
            value={Math.min(currentTime, maxDuration)}
            onChange={handleSeek}
            aria-label={t.audio.progressLabel}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[var(--accent-gold)] bg-[var(--bg-card)] border border-[var(--border-hairline)]"
            style={{
              background: `linear-gradient(to right, var(--accent-gold) ${progressPct}%, var(--bg-card) ${progressPct}%)`,
            }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[var(--text-secondary)]">
          <span>{formatAudioTime(currentTime)}</span>
          <span>{duration > 0 ? formatAudioTime(duration) : '--:--'}</span>
        </div>
      </div>

      {/* Primary Transport Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? t.audio.pause : t.audio.play}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-gold)] text-[#07111F] text-xs font-semibold min-h-[44px] whitespace-nowrap hover:opacity-90 transition-opacity"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 shrink-0" />
                <span>{t.audio.pause}</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 shrink-0" />
                <span>{t.audio.play}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReplay}
            aria-label={t.audio.replay}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)]/60 min-h-[44px] whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>{t.audio.replay}</span>
          </button>

          <button
            type="button"
            onClick={handleStop}
            aria-label={t.audio.stop}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)]/60 min-h-[44px] whitespace-nowrap"
          >
            <Square className="w-3.5 h-3.5 shrink-0" />
            <span>{t.audio.stop}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsRepeating((r) => !r)}
          aria-pressed={isRepeating}
          className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold min-h-[44px] whitespace-nowrap transition-colors ${
            isRepeating
              ? 'bg-[var(--bg-elevated)] border-[var(--accent-gold)] text-[var(--accent-gold)]'
              : 'bg-[var(--bg-card)] border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Repeat className="w-3.5 h-3.5 shrink-0" />
          <span>{isRepeating ? t.audio.repeatOn : t.audio.repeatOff}</span>
        </button>
      </div>

      {isLoading && <p className="text-xs text-[var(--accent-gold)]">{t.audio.loading}</p>}

      {syncNote && !audioError && (
        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">{syncNote}</p>
      )}

      {audioError && (
        <div className="rounded-lg bg-[var(--bg-card)] border border-amber-500/40 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-amber-400">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{audioError}</span>
          </div>
          <button
            type="button"
            onClick={handleRetry}
            className="px-3 py-1.5 rounded-lg bg-[var(--accent-gold)] text-[#07111F] font-semibold"
          >
            {t.audio.retry}
          </button>
        </div>
      )}
    </div>
  );
};
