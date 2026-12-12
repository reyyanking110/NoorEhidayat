import { idbListCustomAudio } from '../utils/storage';

export interface BuiltInAudioTone {
  id: string;
  labelEn: string;
  labelUr: string;
  labelAr: string;
  src: string;
  durationLabel: string;
}

export const BUILTIN_AUDIO_TONES: BuiltInAudioTone[] = [
  {
    id: 'hijaz-dawn',
    labelEn: 'Hijaz Maqam Dawn Chime (Original)',
    labelUr: 'مقامِ حجاز سحری دھن (اصل)',
    labelAr: 'نغمة مقام الحجاز الفجرية (أصلية)',
    src: '/audio/hijaz-dawn.wav',
    durationLabel: '0:09',
  },
  {
    id: 'najaf-chime',
    labelEn: 'Najaf Harmonic Bell (Original)',
    labelUr: 'نجف ہارمونک chime (اصل)',
    labelAr: 'رنين النجف التوافقي (أصلي)',
    src: '/audio/najaf-chime.wav',
    durationLabel: '0:09',
  },
  {
    id: 'soft-reminder',
    labelEn: 'Soft Prayer Chime (Original)',
    labelUr: 'نرم یاددہانی chime (اصل)',
    labelAr: 'تنبيه صلاة هادئ (أصلي)',
    src: '/audio/soft-reminder.wav',
    durationLabel: '0:04',
  },
];

let activeAudioEl: HTMLAudioElement | null = null;
let activeObjectUrl: string | null = null;

export function stopAlarmAudio(): void {
  if (activeAudioEl) {
    activeAudioEl.pause();
    activeAudioEl.currentTime = 0;
    activeAudioEl = null;
  }
  if (activeObjectUrl) {
    URL.revokeObjectURL(activeObjectUrl);
    activeObjectUrl = null;
  }
}

export async function playAlarmAudio(audioId: string, onEnded?: () => void): Promise<void> {
  stopAlarmAudio();

  let src = BUILTIN_AUDIO_TONES[0].src;
  if (audioId.startsWith('custom:')) {
    const targetId = audioId.slice('custom:'.length);
    const list = await idbListCustomAudio();
    const match = list.find((item) => item.id === targetId);
    if (match) {
      const blob = new Blob([match.data], { type: match.mimeType || 'audio/mpeg' });
      activeObjectUrl = URL.createObjectURL(blob);
      src = activeObjectUrl;
    }
  } else {
    const builtIn = BUILTIN_AUDIO_TONES.find((t) => t.id === audioId);
    if (builtIn) src = builtIn.src;
  }

  const audio = new Audio(src);
  activeAudioEl = audio;
  audio.onended = () => {
    stopAlarmAudio();
    onEnded?.();
  };
  await audio.play();
}

export function getNotificationPermissionState(): NotificationPermission | 'unsupported' {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export async function requestAppNotificationPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.requestPermission();
}

export async function triggerPrayerNotification(title: string, body: string): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }
  if (Notification.permission !== 'granted') {
    return false;
  }
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && reg.showNotification) {
        await reg.showNotification(title, {
          body,
          icon: '/pwa-192x192.png',
          badge: '/pwa-192x192.png',
          tag: 'noor-prayer-alert',
        });
        return true;
      }
    }
    new Notification(title, { body, icon: '/pwa-192x192.png' });
    return true;
  } catch {
    return false;
  }
}

export function isCapacitorNative(): boolean {
  return Boolean(
    typeof window !== 'undefined' &&
      (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()
  );
}
