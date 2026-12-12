import React, { useState } from 'react';
import { BookOpen, Compass, HeartHandshake, Palette } from 'lucide-react';
import type { Translations } from '../utils/i18n';

interface OwnerDetailsViewProps {
  t: Translations;
}

const OWNER_PORTRAIT_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.09.15_PM_7758de73.jpeg';

export const OwnerDetailsView: React.FC<OwnerDetailsViewProps> = ({ t }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="space-y-8">
      {/* Editorial Profile Composition */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Portrait Container — preserves uploaded photograph untouched */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative w-full aspect-[4/5] max-w-sm mx-auto lg:max-w-none rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-secondary)]">
              {!imgError ? (
                <img
                  src={OWNER_PORTRAIT_URL}
                  alt="Reyyan Abbas — Graphic & Web Designer, Founder & Creator of Noor-e-Hidayat"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-2 bg-[var(--bg-elevated)]">
                  <div className="font-display text-3xl font-semibold text-[var(--accent-gold)]">
                    RA
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    REYYAN ABBAS
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Founder & Creator of Noor-e-Hidayat
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Profile Typography & Vision */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-xs font-medium text-[var(--accent-gold)]">
                {t.owner.kicker}
              </div>

              <div className="space-y-1.5">
                <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
                  REYYAN ABBAS
                </h1>
                <p className="text-base font-medium text-[var(--accent-gold)]">
                  Graphic & Web Designer
                </p>
                <p className="text-sm text-[var(--text-secondary)]">
                  Founder & Creator of Noor-e-Hidayat
                </p>
              </div>

              <div className="islamic-divider my-2" />

              <div className="space-y-3">
                <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                  {t.owner.aboutHeading}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Reyyan Abbas is a dedicated Graphic & Web Designer committed to crafting serene,
                  high-clarity digital experiences rooted in visual elegance and purposeful design.
                  Through thoughtful typography, restrained aesthetics, and accessible web
                  engineering, his work seeks to make authentic Islamic resources calm, reliable, and
                  inviting for everyday worship.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                  {t.owner.craftHeading}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Noor-e-Hidayat was envisioned and created specifically for the Shia Ithna Ashari
                  community as an ad-free, respectful spiritual companion bringing together
                  Fiqh-e-Jafariya prayer calculations, the complete Holy Quran, authentic Duas and
                  Ziyarat with Arabic audio recitations, daily Tasbeeh, and Shia religious guidance.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[var(--border-hairline)] text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                  <Palette className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" />
                  <span>Design Discipline</span>
                </div>
                <p className="text-[var(--text-secondary)]">
                  Graphic & Web Design · Visual Identity
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                  <BookOpen className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" />
                  <span>Core Principle</span>
                </div>
                <p className="text-[var(--text-secondary)]">
                  Verified Texts & Authentic Recitations
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                  <Compass className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" />
                  <span>Tradition</span>
                </div>
                <p className="text-[var(--text-secondary)]">
                  Shia Ithna Ashari · Fiqh-e-Jafariya
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Respectful Dua Request Section */}
      <section
        aria-labelledby="owner-dua-heading"
        className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 sm:p-10 text-center space-y-5"
      >
        <p className="font-arabic text-2xl sm:text-3xl text-[var(--accent-gold)] leading-relaxed">
          رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ
        </p>

        <div className="max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-medium text-[var(--accent-gold)]">
            <HeartHandshake className="w-4 h-4 shrink-0" />
            <span>Iltemas-e-Dua</span>
          </div>

          <h2
            id="owner-dua-heading"
            className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]"
          >
            {t.owner.duaTitle}
          </h2>

          <div className="islamic-divider max-w-xs mx-auto my-3" />

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {t.owner.duaMessage}
          </p>
        </div>

        <p className="font-arabic text-xl text-[var(--text-primary)]/90 pt-2">
          اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ وَعَجِّلْ فَرَجَهُمْ
        </p>
      </section>
    </div>
  );
};
