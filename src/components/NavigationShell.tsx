import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CircleDot,
  Clock,
  Compass,
  Download,
  HeartHandshake,
  Home,
  LayoutGrid,
  Menu,
  MoonStar,
  SlidersHorizontal,
  Sparkles,
  Sun,
  User,
  WifiOff,
  X,
} from 'lucide-react';
import type { Language, NavTab, ThemeMode } from '../types';
import type { Translations } from '../utils/i18n';
import { BrandMark } from './BrandMark';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface NavigationShellProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  t: Translations;
  language: Language;
  theme: ThemeMode;
  onToggleTheme: () => void;
  children: React.ReactNode;
}

export const NavigationShell: React.FC<NavigationShellProps> = ({
  activeTab,
  onSelectTab,
  t,
  theme,
  onToggleTheme,
  children,
}) => {
  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primarySidebarItems: {
    id: NavTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'quran', label: t.nav.quran, icon: BookOpen },
    { id: 'duas', label: t.nav.duas, icon: HeartHandshake },
    { id: 'ziyarat', label: t.nav.ziyarat, icon: Sparkles },
    { id: 'tasbeeh', label: t.nav.tasbeeh, icon: CircleDot },
    { id: 'prayer', label: t.nav.prayer, icon: Clock },
    { id: 'bookmarks', label: t.nav.bookmarks, icon: Bookmark },
    { id: 'settings', label: t.nav.settings, icon: SlidersHorizontal },
    { id: 'owner', label: t.nav.owner, icon: User },
  ];

  const companionSidebarItems: {
    id: NavTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'amaal', label: t.nav.amaal, icon: Compass },
    { id: 'more', label: t.nav.more, icon: LayoutGrid },
  ];

  const mobileBottomItems: {
    id: NavTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'quran', label: t.nav.quran, icon: BookOpen },
    { id: 'duas', label: t.nav.duas, icon: HeartHandshake },
    { id: 'tasbeeh', label: t.nav.tasbeeh, icon: CircleDot },
    { id: 'more', label: t.nav.more, icon: LayoutGrid },
  ];

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleSelectNav = (tab: NavTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  const renderSidebarLinks = () => (
    <div className="space-y-5">
      <div>
        <div className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
          {t.nav.primaryGroup}
        </div>
        <div className="space-y-1">
          {primarySidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)] ${
                  isActive
                    ? 'bg-[var(--bg-card)] text-[var(--accent-gold)] border border-[var(--border-hairline)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]/50 border border-transparent'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-[var(--border-hairline)]">
        <div className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
          {t.nav.companionGroup}
        </div>
        <div className="space-y-1">
          {companionSidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)] ${
                  isActive
                    ? 'bg-[var(--bg-card)] text-[var(--accent-gold)] border border-[var(--border-hairline)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]/50 border border-transparent'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderSidebarFooter = () => (
    <div className="space-y-2.5 pt-4 border-t border-[var(--border-hairline)]">
      {!isOnline && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] text-xs text-[var(--accent-gold)]">
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span>Offline Mode</span>
        </div>
      )}

      {!isInstalled && (isInstallable || isIOS) && (
        <button
          type="button"
          onClick={() => (isInstallable ? void install() : setShowIOSGuide(true))}
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[var(--accent-gold)] text-[#07111F] text-xs font-semibold hover:opacity-90 transition-opacity min-h-[44px]"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>{t.settings.installApp}</span>
        </button>
      )}

      <button
        type="button"
        onClick={onToggleTheme}
        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px]"
      >
        <span>{theme === 'dark' ? t.settings.darkNavy : t.settings.warmIvory}</span>
        {theme === 'dark' ? (
          <MoonStar className="w-4 h-4 text-[var(--accent-gold)]" />
        ) : (
          <Sun className="w-4 h-4 text-[var(--accent-gold)]" />
        )}
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[272px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-[var(--bg-secondary)] border-e border-[var(--border-hairline)] px-4 py-6 justify-between">
        <div className="flex items-center gap-3 px-2 pb-5 border-b border-[var(--border-hairline)] shrink-0">
          <BrandMark className="w-9 h-9 shrink-0" />
          <div className="min-w-0">
            <div className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] truncate">
              {t.appName}
            </div>
            <div className="text-[11px] leading-snug text-[var(--text-secondary)] truncate">
              {t.appSubtitle}
            </div>
          </div>
        </div>

        <nav aria-label="Main navigation" className="flex-1 overflow-y-auto py-5 pe-1">
          {renderSidebarLinks()}
        </nav>

        <div className="shrink-0">{renderSidebarFooter()}</div>
      </aside>

      {/* Mobile Compact Header (52px — within 15% cap combined with 64px bottom nav) */}
      <header className="lg:hidden sticky top-0 z-30 h-[52px] px-3 flex items-center justify-between bg-[var(--bg-primary)]/95 backdrop-blur-md border-b border-[var(--border-hairline)]">
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label={t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-sidebar-drawer"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
          <BrandMark className="w-7 h-7 shrink-0" />
          <span className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap truncate">
            {t.appName}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {!isOnline && (
            <span className="text-xs text-[var(--accent-gold)] px-2" aria-label="Offline mode">
              <WifiOff className="w-4 h-4" />
            </span>
          )}
          {!isInstalled && (isInstallable || isIOS) && (
            <button
              type="button"
              onClick={() => (isInstallable ? void install() : setShowIOSGuide(true))}
              aria-label={t.settings.installApp}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[var(--accent-gold)] hover:bg-[var(--bg-card)] transition-colors"
            >
              <Download className="w-[18px] h-[18px]" />
            </button>
          )}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.settings.warmIvory : t.settings.darkNavy}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors"
          >
            {theme === 'dark' ? (
              <MoonStar className="w-[18px] h-[18px] text-[var(--accent-gold)]" />
            ) : (
              <Sun className="w-[18px] h-[18px] text-[var(--accent-gold)]" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside
            id="mobile-sidebar-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile sidebar navigation"
            className="relative z-10 w-[288px] max-w-[85vw] h-full bg-[var(--bg-secondary)] border-e border-[var(--border-hairline)] flex flex-col justify-between px-4 py-5"
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)] shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <BrandMark className="w-8 h-8 shrink-0" />
                <div className="min-w-0">
                  <div className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)] truncate">
                    {t.appName}
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)] truncate">
                    {t.appSubtitle}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={t.nav.closeMenu}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile drawer navigation" className="flex-1 overflow-y-auto py-4 pe-1">
              {renderSidebarLinks()}
            </nav>

            <div className="shrink-0">{renderSidebarFooter()}</div>
          </aside>
        </div>
      )}

      {/* Main Content Workspace */}
      <main className="flex-1 min-w-0 pb-24 lg:pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-8">{children}</div>
      </main>

      {/* Mobile Fixed Bottom Navigation Bar (64px) */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--bg-secondary)]/95 backdrop-blur-md border-t border-[var(--border-hairline)] pb-safe"
      >
        <div className="grid grid-cols-5 h-16 items-center max-w-lg mx-auto">
          {mobileBottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center min-h-[48px] px-1 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)] ${
                  isActive
                    ? 'text-[var(--accent-gold)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className="text-[11px] font-medium mt-1 whitespace-nowrap truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* iOS Safari Install Guide Modal */}
      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
        >
          <div className="w-full max-w-sm rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6">
            <h3 id="ios-install-title" className="text-lg font-semibold text-[var(--text-primary)]">
              Install Noor-e-Hidayat on iOS
            </h3>
            <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
              1. Tap the <strong>Share</strong> icon in Safari’s toolbar.<br />
              2. Scroll down and select <strong>Add to Home Screen</strong>.
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full min-h-[44px] rounded-xl bg-[var(--accent-gold)] text-[#07111F] text-sm font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
