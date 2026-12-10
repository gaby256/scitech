import React, { useEffect, useState } from 'react';
import {
  Atom,
  Award,
  BookOpen,
  Briefcase,
  Home,
  Microscope,
  RefreshCw,
  Sparkles,
  X,
} from 'lucide-react';
import { BadgesModal } from './components/BadgesModal';
import { ModuleBusiness } from './components/ModuleBusiness';
import { ModuleEcoHouse } from './components/ModuleEcoHouse';
import { ModuleKnowledge } from './components/ModuleKnowledge';
import { ModuleMethod } from './components/ModuleMethod';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { INSPIRATIONAL_QUOTES, LAB_BADGES } from './data/scitechData';
import { useGamification } from './hooks/useGamification';
import { ModuleId } from './types/scitech';

const NAV_ITEMS: { id: ModuleId; label: string; shortLabel: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'knowledge', label: 'Conocimiento', shortLabel: 'Saber', icon: BookOpen },
  { id: 'method', label: 'Método Científico', shortLabel: 'Método', icon: Microscope },
  { id: 'ecohouse', label: 'Casa Eco-Friendly', shortLabel: 'Eco-Casa', icon: Home },
  { id: 'business', label: 'Gestión Empresarial', shortLabel: 'Gestión', icon: Briefcase },
];

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>('knowledge');
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [showBadges, setShowBadges] = useState(false);

  const {
    xp,
    level,
    levelProgress,
    unlockedBadges,
    completedActions,
    toast,
    dismissToast,
    awardAction,
    unlockBadge,
    resetProgress,
  } = useGamification();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % INSPIRATIONAL_QUOTES.length);
    }, 9000);
    return () => window.clearInterval(interval);
  }, []);

  const currentQuote = INSPIRATIONAL_QUOTES[quoteIdx];

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 pb-20 md:pb-8">
      {/* Compact Top App Bar (3-zone contract, <=56px height) */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#0F172A]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
            <Atom className="h-5 w-5 text-cyan-400" aria-hidden="true" />
            <span className="font-display text-base font-bold tracking-tight text-white">
              SciTech Lab
            </span>
          </div>

          {/* Zone 2: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Módulos de SciTech Lab">
            {NAV_ITEMS.map((item) => {
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveModule(item.id)}
                  className={`py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'border-cyan-400 text-white'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Gamification Trigger + PWA Install */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowBadges(true)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-cyan-500/50 hover:bg-slate-800 whitespace-nowrap shrink-0"
              aria-label="Abrir bitácora de XP e insignias"
            >
              <Award className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span className="font-mono-tabular text-amber-300">{xp} XP</span>
              <span className="text-slate-500" aria-hidden="true">·</span>
              <span className="font-mono-tabular text-emerald-400">
                {unlockedBadges.length}/{LAB_BADGES.length}
              </span>
            </button>
            <PWAInstallButton />
          </div>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main className="mx-auto max-w-6xl px-4 pt-4 sm:px-6 sm:pt-6">
        {/* Rotating Inspirational Banner (scrolls naturally to preserve mobile sticky cap) */}
        <div className="mb-6 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/30 p-3.5 sm:p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-cyan-400">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{currentQuote.source}</span>
              </div>
              <p className="mt-1 text-xs font-medium leading-relaxed text-slate-200 sm:text-sm">
                “{currentQuote.text}”
              </p>
            </div>
            <button
              type="button"
              onClick={() => setQuoteIdx((prev) => (prev + 1) % INSPIRATIONAL_QUOTES.length)}
              aria-label="Siguiente frase inspiradora"
              className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/60 text-slate-400 transition-colors hover:text-cyan-300"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Active Lab Module */}
        {activeModule === 'knowledge' && (
          <ModuleKnowledge
            awardAction={awardAction}
            unlockBadge={unlockBadge}
            completedActions={completedActions}
          />
        )}
        {activeModule === 'method' && (
          <ModuleMethod awardAction={awardAction} unlockBadge={unlockBadge} />
        )}
        {activeModule === 'ecohouse' && (
          <ModuleEcoHouse awardAction={awardAction} unlockBadge={unlockBadge} />
        )}
        {activeModule === 'business' && (
          <ModuleBusiness awardAction={awardAction} unlockBadge={unlockBadge} />
        )}
      </main>

      {/* Mobile Bottom Navigation Bar (Fixed, <=60px height, touch targets >=44px) */}
      <nav
        aria-label="Navegación principal móvil"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-800/90 bg-[#0F172A]/95 backdrop-blur-md md:hidden"
      >
        <div className="grid h-15 grid-cols-4 items-center">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveModule(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                  isActive ? 'text-cyan-400' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-tight">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* XP & Badge Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-18 left-4 right-4 z-40 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-emerald-500/40 bg-slate-900/95 px-4 py-3 shadow-2xl backdrop-blur-md md:bottom-6 md:left-auto md:right-6"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Award className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">{toast.title}</p>
              <p className="font-mono-tabular text-[11px] font-semibold text-emerald-400">
                +{toast.xpGain} XP Científico
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Cerrar notificación"
            className="flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-lg text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <OfflineIndicator />

      <BadgesModal
        isOpen={showBadges}
        onClose={() => setShowBadges(false)}
        xp={xp}
        level={level}
        levelProgress={levelProgress}
        unlockedBadges={unlockedBadges}
        onReset={resetProgress}
      />
    </div>
  );
}
